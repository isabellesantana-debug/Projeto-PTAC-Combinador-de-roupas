import { describe, it, expect } from 'vitest'
import { validarRoupa } from './validar-roupa'

describe('validarRoupa', () => {
  const roupaValida = {
    nome: 'Camiseta branca',
    categoria: 'Parte de cima',
    tipo: 'Camiseta',
    cor: 'Branco',
  }

  it('deve retornar true para uma roupa com todos os campos preenchidos', () => {
    expect(validarRoupa(roupaValida)).toBe(true)
  })

  it('deve retornar false quando faltar um campo obrigatório', () => {
    const roupa = { ...roupaValida, cor: '' }

    expect(validarRoupa(roupa)).toBe(false)
  })

  it('deve retornar false quando um campo tiver apenas espaços', () => {
    const roupa = { ...roupaValida, nome: '   ' }

    expect(validarRoupa(roupa)).toBe(false)
  })
})