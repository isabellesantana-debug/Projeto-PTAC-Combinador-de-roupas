
import { useState } from 'react'

const formularioVazio = {
  nome: '',
  tipo: '',
  cor: [],
  modelagem: '',
  cintura: '',
  estampa: '',
  tecido: '',
  ocasiao: '',
  descricao: '',
  imagemUrl: '',
}

function CalcaForm({ calcaInicial, onSubmit, onCancelar }) {
  const [formulario, setFormulario] = useState(() => ({
    ...formularioVazio,
    ...calcaInicial,
    cor: calcaInicial?.cor || [],
    imagemUrl: calcaInicial?.imagem?.valor || '',
  }))

  const [novaCor, setNovaCor] = useState('')
  const [erro, setErro] = useState('')

  function atualizarCampo(event) {
    const { name, value } = event.target
    setFormulario((atual) => ({ ...atual, [name]: value }))
    setErro('')
  }

  function adicionarCor() {
    const cor = novaCor.trim()

    if (!cor) return

    if (formulario.cor.some((item) => item.toLowerCase() === cor.toLowerCase())) {
      setErro('Essa cor já foi adicionada.')
      return
    }

    setFormulario((atual) => ({
      ...atual,
      cor: [...atual.cor, cor],
    }))

    setNovaCor('')
    setErro('')
  }

  function removerCor(corRemover) {
    setFormulario((atual) => ({
      ...atual,
      cor: atual.cor.filter((cor) => cor !== corRemover),
    }))
  }

  function enviarFormulario(event) {
    event.preventDefault()

    if (
      !formulario.nome.trim() ||
      !formulario.tipo ||
      formulario.cor.length === 0 ||
      !formulario.modelagem ||
      !formulario.cintura
    ) {
      setErro('Preencha os campos obrigatórios.')
      return
    }

    const calca = {
      nome: formulario.nome.trim(),
      tipo: formulario.tipo,
      cor: formulario.cor,
      modelagem: formulario.modelagem,
      cintura: formulario.cintura,
      estampa: formulario.estampa.trim() || undefined,
      tecido: formulario.tecido.trim() || undefined,
      ocasiao: formulario.ocasiao.trim() || undefined,
      descricao: formulario.descricao.trim() || undefined,
      imagem: formulario.imagemUrl.trim()
        ? {
            tipo: 'url',
            valor: formulario.imagemUrl.trim(),
          }
        : undefined,
    }

    onSubmit(calca)
  }

  return (
    <form className="roupa-form" onSubmit={enviarFormulario} noValidate>
      <div className="form-heading">
        <div>
          <span className="form-subtitle">
            {calcaInicial ? 'EDIÇÃO DE CALÇA' : 'CADASTRO DE CALÇA'}
          </span>
          <h2>{calcaInicial ? 'Editar calça' : 'Adicionar nova calça'}</h2>
          <p>Preencha as informações da peça abaixo.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Nome da calça <span className="required">*</span>
          <input
            name="nome"
            value={formulario.nome}
            onChange={atualizarCampo}
            placeholder="Ex.: Calça jeans azul"
            required
          />
        </label>

        <label>
          Tipo de peça <span className="required">*</span>
          <select
            name="tipo"
            value={formulario.tipo}
            onChange={atualizarCampo}
            required
          >
            <option value="">Selecione o tipo</option>
            <option value="Jeans">Jeans</option>
            <option value="Social">Social</option>
            <option value="Legging">Legging</option>
            <option value="Pantalona">Pantalona</option>
            <option value="Cargo">Cargo</option>
            <option value="Moletom">Moletom</option>
            <option value="Short">Short</option>
            <option value="Outro">Outro</option>
          </select>
        </label>

        <label>
          Modelagem <span className="required">*</span>
          <select
            name="modelagem"
            value={formulario.modelagem}
            onChange={atualizarCampo}
            required
          >
            <option value="">Selecione</option>
            <option value="Skinny">Skinny</option>
            <option value="Slim">Slim</option>
            <option value="Reta">Reta</option>
            <option value="Wide leg">Wide leg</option>
            <option value="Flare">Flare</option>
            <option value="Mom">Mom</option>
            <option value="Baggy">Baggy</option>
            <option value="Outro">Outro</option>
          </select>
        </label>

        <label>
          Cintura <span className="required">*</span>
          <select
            name="cintura"
            value={formulario.cintura}
            onChange={atualizarCampo}
            required
          >
            <option value="">Selecione</option>
            <option value="Baixa">Baixa</option>
            <option value="Média">Média</option>
            <option value="Alta">Alta</option>
          </select>
        </label>

        <label>
          Estampa
          <input
            name="estampa"
            value={formulario.estampa}
            onChange={atualizarCampo}
            placeholder="Ex.: Lisa, listrada..."
          />
        </label>

        <label>
          Tecido
          <input
            name="tecido"
            value={formulario.tecido}
            onChange={atualizarCampo}
            placeholder="Ex.: Jeans, algodão..."
          />
        </label>

        <label>
          Ocasião
          <input
            name="ocasiao"
            value={formulario.ocasiao}
            onChange={atualizarCampo}
            placeholder="Ex.: Casual, trabalho..."
          />
        </label>

        <label>
          URL da imagem
          <input
            type="url"
            name="imagemUrl"
            value={formulario.imagemUrl}
            onChange={atualizarCampo}
            placeholder="https://..."
          />
        </label>
      </div>

      <div className="campo-cores">
        <label>
          Cores <span className="required">*</span>
        </label>

        <div className="form-grid">
          <input
            value={novaCor}
            onChange={(event) => setNovaCor(event.target.value)}
            placeholder="Ex.: Azul"
          />

          <button
            type="button"
            className="btn-secondary"
            onClick={adicionarCor}
          >
            Adicionar cor
          </button>
        </div>

        <div className="lista-cores">
          {formulario.cor.map((cor) => (
            <span key={cor}>
              {cor}
              <button
                type="button"
                onClick={() => removerCor(cor)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <label>
        Descrição
        <textarea
          name="descricao"
          value={formulario.descricao}
          onChange={atualizarCampo}
          placeholder="Outras informações sobre a calça..."
          rows="4"
        />
      </label>

      {erro && <p className="form-error">{erro}</p>}

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onCancelar}
        >
          Cancelar
        </button>

        <button type="submit" className="btn-primary">
          {calcaInicial ? 'Salvar alterações' : 'Adicionar calça'}
        </button>
      </div>
    </form>
  )
}

export default CalcaForm
