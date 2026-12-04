import { describe, it, expect } from 'vitest'
import { contarRoupasIndisponiveis } from './contar-roupas-indisponiveis'

describe('contarRoupasIndisponiveis', () => {
  it('deve contar somente as roupas indisponíveis', () => {
    const roupas = [
      { nome: 'Camiseta', indisponivel: false },
      { nome: 'Calça', indisponivel: true },
      { nome: 'Vestido', indisponivel: true },
    ]

    expect(contarRoupasIndisponiveis(roupas)).toBe(2)
  })

  it('deve retornar zero quando nenhuma roupa estiver indisponível', () => {
    const roupas = [
      { nome: 'Camiseta', indisponivel: false },
      { nome: 'Calça', indisponivel: false },
    ]

    expect(contarRoupasIndisponiveis(roupas)).toBe(0)
  })

  it('deve retornar zero quando a lista estiver vazia', () => {
    expect(contarRoupasIndisponiveis([])).toBe(0)
  })
})