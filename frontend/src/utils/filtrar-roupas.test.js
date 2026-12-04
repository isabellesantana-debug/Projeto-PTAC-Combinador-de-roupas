import { describe, it, expect } from 'vitest'
import { filtrarRoupas } from './filtrar-roupas'

describe('filtrarRoupas', () => {
  const roupas = [
    { nome: 'Camiseta branca' },
    { nome: 'Calça jeans' },
    { nome: 'Camiseta preta' },
  ]

  it('deve retornar todas as roupas quando a busca estiver vazia', () => {
    expect(filtrarRoupas(roupas, '')).toEqual(roupas)
  })

  it('deve filtrar roupas pelo nome', () => {
    expect(filtrarRoupas(roupas, 'camiseta')).toEqual([
      { nome: 'Camiseta branca' },
      { nome: 'Camiseta preta' },
    ])
  })

  it('deve ignorar espaços e diferenças entre maiúsculas e minúsculas', () => {
    expect(filtrarRoupas(roupas, '  CAMISETA  ')).toHaveLength(2)
  })

  it('deve retornar uma lista vazia quando não encontrar resultados', () => {
    expect(filtrarRoupas(roupas, 'vestido')).toEqual([])
  })
})