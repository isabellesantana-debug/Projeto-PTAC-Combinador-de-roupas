import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import RoupaList from './RoupaList'

vi.mock('./RoupaCard', () => ({
  default: ({ roupa }) => <div>{roupa.nome}</div>,
}))

describe('RoupaList', () => {
  it('deve exibir uma mensagem quando não houver roupas', () => {
    render(<RoupaList roupas={[]} />)

    expect(
      screen.getByText('Nenhuma roupa encontrada')
    ).toBeInTheDocument()
  })

  it('deve exibir os nomes das roupas recebidas', () => {
    const roupas = [
      { id: '1', nome: 'Camiseta branca' },
      { id: '2', nome: 'Calça jeans' },
    ]

    render(<RoupaList roupas={roupas} />)

    expect(screen.getByText('Camiseta branca')).toBeInTheDocument()
    expect(screen.getByText('Calça jeans')).toBeInTheDocument()
  })
})