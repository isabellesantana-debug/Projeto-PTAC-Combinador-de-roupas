import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SearchBar from './SearchBar'

describe('SearchBar', () => {
  it('deve exibir o campo de busca', () => {
    render(<SearchBar valor="" onChange={() => {}} />)

    expect(
      screen.getByRole('searchbox', { name: 'Buscar roupas pelo nome' })
    ).toBeInTheDocument()
  })

  it('deve chamar onChange quando o usuário digitar', () => {
    const onChange = vi.fn()

    render(<SearchBar valor="" onChange={onChange} />)

    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Buscar roupas pelo nome' }),
      { target: { value: 'Camiseta' } }
    )

    expect(onChange).toHaveBeenCalledWith('Camiseta')
  })
})