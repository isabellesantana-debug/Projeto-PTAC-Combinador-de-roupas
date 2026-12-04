import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import RoupaForm from './RoupaForm'

describe('RoupaForm', () => {
  it('deve impedir o envio quando os campos obrigatórios estiverem vazios', () => {
    const onSubmit = vi.fn()

    render(
      <RoupaForm
        onSubmit={onSubmit}
        onCancelar={() => {}}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'Adicionar roupa' }))

    expect(
      screen.getByText('Preencha todos os campos obrigatórios.')
    ).toBeInTheDocument()

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('deve enviar os dados quando os campos obrigatórios estiverem preenchidos', () => {
    const onSubmit = vi.fn()

    render(
      <RoupaForm
        onSubmit={onSubmit}
        onCancelar={() => {}}
      />
    )

    fireEvent.change(screen.getByLabelText(/Nome da roupa/), {
      target: { value: 'Camiseta branca' },
    })

    fireEvent.change(screen.getByLabelText(/Categoria/), {
      target: { value: 'Parte de cima' },
    })

    fireEvent.change(screen.getByLabelText(/Tipo de peça/), {
      target: { value: 'Camiseta' },
    })

    fireEvent.change(screen.getByLabelText(/Cor/), {
      target: { value: 'Branco' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Adicionar roupa' }))

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        nome: 'Camiseta branca',
        categoria: 'Parte de cima',
        tipo: 'Camiseta',
        cor: 'Branco',
        estampa: 'Lisa',
      })
    )
  })
})