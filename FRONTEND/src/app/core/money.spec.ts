import { compare, convert, fromCents, ratio, scale, sum, toCents } from './money';

describe('dinero en centavos enteros', () => {
  it('convierte texto y números sin errores de coma flotante', () => {
    expect(toCents('0.1')).toBe(10n);
    expect(toCents(0.1 + 0.2)).toBe(30n);
    expect(toCents('1e3')).toBeNull();
    expect(toCents('12,50')).toBeNull();
    expect(fromCents(-5n)).toBe('-0.05');
  });
  it('suma exacta', () => {
    expect(sum(['0.10', '0.20', 0.3])).toBe('0.60');
    expect(sum(['999999999.99', '0.01'])).toBe('1000000000.00');
  });
  it('convierte con la misma regla half-up que el servidor', () => {
    expect(convert('50.00', '1.111111111111')).toBe('55.56');
    expect(convert('0.01', '0.5')).toBe('0.01');
    expect(convert('0.01', '0.49')).toBe('0.00');
    expect(convert('-10.00', '0.9')).toBe('-9.00');
    expect(convert('10', null)).toBeNull();
    expect(convert('10', '-1')).toBeNull();
  });
  it('proporción para barras', () => {
    expect(ratio('25', '100')).toBe(25);
    expect(ratio('1', '0')).toBe(0);
  });
  it('escala y compara sin coma flotante', () => {
    expect(scale('12.00', 52, 12)).toBe('52.00');
    expect(scale('10.00', 1, 12)).toBe('0.83');
    expect(compare('0.30', 0.1 + 0.2)).toBe(0);
    expect(compare('1.01', '1.1')).toBe(-1);
  });
  it('rechaza entradas vacías, malformadas o con más de dos decimales y normaliza espacios', () => {
    for (const invalid of ['', '   ', null, undefined, '12.345', '--5', '.50', '10.', 'abc']) {
      expect(toCents(invalid)).toBeNull();
    }
    expect(toCents('  45.5  ')).toBe(4550n);
    expect(toCents('-0.99')).toBe(-99n);
    expect(toCents(0)).toBe(0n);
    expect(toCents('999999999.99')).toBe(99999999999n);
    expect(fromCents(0n)).toBe('0.00');
    expect(fromCents(1n)).toBe('0.01');
    expect(fromCents(-105n)).toBe('-1.05');
  });
  it('aplica redondeo half-up simétrico en negativos y rechaza tasas fuera de precisión', () => {
    expect(convert('-0.01', '0.5')).toBe('-0.01');
    expect(convert('-0.01', '0.49')).toBe('0.00');
    expect(convert('10.00', '')).toBeNull();
    expect(convert('10.00', undefined)).toBeNull();
    expect(convert('10.00', '1.1234567890123')).toBeNull();
    expect(convert('10.00', '1000000000')).toBeNull();
    expect(convert('invalido', '0.9')).toBeNull();
  });
  it('maneja valores nulos o inválidos de forma segura en suma, proporción, escala y comparación', () => {
    expect(sum([])).toBe('0.00');
    expect(sum(['10.50', null, undefined, 'invalido', '-3.25'])).toBe('7.25');
    expect(ratio('50', '-100')).toBe(0);
    expect(ratio('1', '3')).toBe(33.33);
    expect(ratio(null, '100')).toBe(0);
    expect(scale('10.00', 1, 0)).toBeNull();
    expect(scale('10.00', 1, -3)).toBeNull();
    expect(scale('10.00', 1.5, 2)).toBeNull();
    expect(scale('-10.00', 1, 3)).toBe('-3.33');
    expect(scale('10.00', 2, 3)).toBe('6.67');
    expect(compare('10.00', '9.99')).toBe(1);
    expect(compare('-5.00', '-4.99')).toBe(-1);
    expect(compare(null, '0.00')).toBe(0);
  });
});
