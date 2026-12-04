
import { useState } from 'react'

const motivos = [
  'Para lavar',
  'No conserto',
  'Emprestada',
  'Outro',
]

function IndisponibilidadeForm({ onConfirmar, onCancelar }) {
  const [motivoSelecionado, setMotivoSelecionado] = useState('Para lavar')
  const [outroMotivo, setOutroMotivo] = useState('')

  function confirmar() {
    const motivo =
      motivoSelecionado === 'Outro'
        ? outroMotivo.trim()
        : motivoSelecionado

    if (!motivo) return

    onConfirmar(motivo)
  }

  return (
    <div className="roupa-detalhes motivo-form">
      <label>Motivo da indisponibilidade:</label>

      <select
        value={motivoSelecionado}
        onChange={(event) => setMotivoSelecionado(event.target.value)}
      >
        {motivos.map((motivo) => (
          <option key={motivo} value={motivo}>
            {motivo}
          </option>
        ))}
      </select>

      {motivoSelecionado === 'Outro' && (
        <input
          type="text"
          value={outroMotivo}
          onChange={(event) => setOutroMotivo(event.target.value)}
          placeholder="Informe o motivo"
          aria-label="Outro motivo da indisponibilidade"
        />
      )}

      <button
        type="button"
        className="btn-primary"
        onClick={confirmar}
        disabled={motivoSelecionado === 'Outro' && !outroMotivo.trim()}
      >
        Confirmar
      </button>

      <button
        type="button"
        className="btn-text"
        onClick={onCancelar}
      >
        Cancelar
      </button>
    </div>
  )
}

export default IndisponibilidadeForm
