import { describe, expect, it } from 'vitest';
import { formatarData, iniciais, normalizar } from './texto';
import { separarDestaques } from './destaque';

describe('texto', () => {
  it('formata data ISO', () => expect(formatarData('2026-12-03')).toBe('03/12/2026'));
  it('normaliza acentos', () => expect(normalizar('  Gonçalves ÁRÉA')).toBe('goncalves area'));
  it('gera iniciais ignorando [PREENCHER] e preposições', () => {
    expect(iniciais('Ana Souza [PREENCHER]')).toBe('AS');
    expect(iniciais('Maria da Silva')).toBe('MS');
    expect(iniciais('Élio')).toBe('É');
  });
  it('separa trechos com **destaque**', () => {
    expect(separarDestaques('O RS precisa de **peritos**.')).toEqual([
      { texto: 'O RS precisa de ', destaque: false },
      { texto: 'peritos', destaque: true },
      { texto: '.', destaque: false },
    ]);
  });
});
