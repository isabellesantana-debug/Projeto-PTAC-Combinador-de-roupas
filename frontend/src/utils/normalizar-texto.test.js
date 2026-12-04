import { describe, it, expect } from 'vitest'
import { normalizarTexto } from './normalizar-texto'

describe('normalizarTexto', () => {
  it('deve remover espaços extras e converter o texto para minúsculas', () => {
    expect(normalizarTexto('  CAMISETA BRANCA  ')).toBe('camiseta branca')
  })

  it('deve retornar uma string vazia quando receber apenas espaços', () => {
    expect(normalizarTexto('   ')).toBe('')
  })

  it('deve lançar um erro quando receber um valor que não seja texto', () => {
    expect(() => normalizarTexto(123)).toThrow('O valor precisa ser um texto.')
  })
})