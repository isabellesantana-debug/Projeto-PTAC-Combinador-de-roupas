
import { useState } from 'react'

function CombinacaoForm({
  blusas,
  calcas,
  onSubmit,
  onCancelar,
}) {
  const [blusaId, setBlusaId] = useState('')
  const [calcaId, setCalcaId] = useState('')
  const [erro, setErro] = useState('')

  function enviarFormulario(event) {
    event.preventDefault()

    if (!blusaId || !calcaId) {
      setErro('Selecione uma blusa e uma calça.')
      return
    }

    onSubmit({
      blusaId,
      calcaId,
    })
  }

  return (
    <form className="roupa-form" onSubmit={enviarFormulario} noValidate>
      <div className="form-heading">
        <div>
          <span className="form-subtitle">NOVA COMBINAÇÃO</span>
          <h2>Criar combinação</h2>
          <p>Escolha uma blusa e uma calça para montar seu look.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Blusa <span className="required">*</span>
          <select
            value={blusaId}
            onChange={(event) => {
              setBlusaId(event.target.value)
              setErro('')
            }}
            required
          >
            <option value="">Selecione uma blusa</option>
            {blusas.map((blusa) => (
              <option key={blusa.id} value={blusa.id}>
                {blusa.nome}
              </option>
            ))}
          </select>
        </label>

        <label>
          Calça <span className="required">*</span>
          <select
            value={calcaId}
            onChange={(event) => {
              setCalcaId(event.target.value)
              setErro('')
            }}
            required
          >
            <option value="">Selecione uma calça</option>
            {calcas.map((calca) => (
              <option key={calca.id} value={calca.id}>
                {calca.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      {blusas.length === 0 && (
        <p className="form-error">
          Cadastre pelo menos uma blusa antes de criar uma combinação.
        </p>
      )}

      {calcas.length === 0 && (
        <p className="form-error">
          Cadastre pelo menos uma calça antes de criar uma combinação.
        </p>
      )}

      {erro && <p className="form-error">{erro}</p>}

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onCancelar}
        >
          Cancelar
        </button>

        <button
          type="submit"
          className="btn-primary"
          disabled={blusas.length === 0 || calcas.length === 0}
        >
          Criar combinação
        </button>
      </div>
    </form>
  )
}

export default CombinacaoForm
