import { describe, expect, it } from 'vitest';
import { diasDesde, hojeEmSaoPaulo } from './dias';

describe('diasDesde', () => {
  it('retorna 0 no próprio dia', () => {
    expect(diasDesde('2025-06-01', new Date('2025-06-01T15:00:00-03:00'))).toBe(0);
  });

  it('conta dias corridos simples', () => {
    expect(diasDesde('2025-06-01', new Date('2025-06-11T12:00:00-03:00'))).toBe(10);
  });

  it('atravessa virada de ano e ano bissexto', () => {
    expect(diasDesde('2023-12-31', new Date('2024-03-01T12:00:00-03:00'))).toBe(61);
  });

  it('retorna negativo para data futura', () => {
    expect(diasDesde('2025-06-10', new Date('2025-06-01T12:00:00-03:00'))).toBe(-9);
  });

  describe('virada de dia perto da meia-noite em São Paulo', () => {
    it('às 23:59 em SP ainda é o mesmo dia, embora em UTC já seja o dia seguinte', () => {
      // 23:59 de 10/06 em SP = 02:59 UTC de 11/06
      const instante = new Date('2025-06-11T02:59:00Z');
      expect(hojeEmSaoPaulo(instante)).toBe('2025-06-10');
      expect(diasDesde('2025-06-01', instante)).toBe(9);
    });

    it('às 00:00 em SP passa a contar o dia seguinte', () => {
      // 00:00 de 11/06 em SP = 03:00 UTC de 11/06
      const instante = new Date('2025-06-11T03:00:00Z');
      expect(hojeEmSaoPaulo(instante)).toBe('2025-06-11');
      expect(diasDesde('2025-06-01', instante)).toBe(10);
    });

    it('às 21:30 em SP (00:30 UTC do dia seguinte) não conta um dia a mais', () => {
      const instante = new Date('2025-06-11T00:30:00Z');
      expect(diasDesde('2025-06-10', instante)).toBe(0);
    });
  });

  it('rejeita formato inválido', () => {
    expect(() => diasDesde('01/06/2025')).toThrow();
  });
});
