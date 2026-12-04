
import { useState } from 'react'

const formularioVazio = {
  nome: '',
  tipo: '',
  cor: [],
  estampa: '',
  manga: '',
  tecido: '',
  ocasiao: '',
  descricao: '',
  imagemUrl: '',
}

function BlusaForm({ blusaInicial, onSubmit, onCancelar }) {
  const [formulario, setFormulario] = useState(() => ({
    ...formularioVazio,
    ...blusaInicial,
    cor: blusaInicial?.cor || [],
    imagemUrl: blusaInicial?.imagem?.valor || '',
  }))

  const [novaCor, setNovaCor] = useState('')
  const [erro, setErro] = useState('')

  function atualizarCampo(event) {
    const { name, value } = event.target

    setFormulario((atual) => ({
      ...atual,
      [name]: value,
    }))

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
      !formulario.tipo.trim() ||
      formulario.cor.length === 0 ||
      !formulario.manga
    ) {
      setErro('Preencha os campos obrigatórios.')
      return
    }

    const blusa = {
      nome: formulario.nome.trim(),
      tipo: formulario.tipo.trim(),
      cor: formulario.cor,
      manga: formulario.manga,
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

    onSubmit(blusa)
  }

  return (
    <form className="roupa-form" onSubmit={enviarFormulario} noValidate>
      <div className="form-heading">
        <div>
          <span className="form-subtitle">
            {blusaInicial ? 'EDIÇÃO DE BLUSA' : 'CADASTRO DE BLUSA'}
          </span>
          <h2>{blusaInicial ? 'Editar blusa' : 'Adicionar nova blusa'}</h2>
          <p>Preencha as informações da peça abaixo.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Nome da blusa <span className="required">*</span>
          <input
            name="nome"
            value={formulario.nome}
            onChange={atualizarCampo}
            placeholder="Ex.: Camiseta básica"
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
            <option value="Camiseta">Camiseta</option>
            <option value="Regata">Regata</option>
            <option value="Blusa">Blusa</option>
            <option value="Camisa">Camisa</option>
            <option value="Top">Top</option>
            <option value="Cropped">Cropped</option>
            <option value="Moletom">Moletom</option>
            <option value="Outro">Outro</option>
          </select>
        </label>

        <label>
          Manga <span className="required">*</span>
          <select
            name="manga"
            value={formulario.manga}
            onChange={atualizarCampo}
            required
          >
            <option value="">Selecione</option>
            <option value="Sem manga">Sem manga</option>
            <option value="Manga curta">Manga curta</option>
            <option value="Manga 3/4">Manga 3/4</option>
            <option value="Manga longa">Manga longa</option>
          </select>
        </label>

        <label>
          Estampa
          <input
            name="estampa"
            value={formulario.estampa}
            onChange={atualizarCampo}
            placeholder="Ex.: Floral, listrada, lisa..."
          />
        </label>

        <label>
          Tecido
          <input
            name="tecido"
            value={formulario.tecido}
            onChange={atualizarCampo}
            placeholder="Ex.: Algodão"
          />
        </label>

        <label>
          Ocasião
          <input
            name="ocasiao"
            value={formulario.ocasiao}
            onChange={atualizarCampo}
            placeholder="Ex.: Casual, festa..."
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
            placeholder="Ex.: Preto"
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
              <button type="button" onClick={() => removerCor(cor)}>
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
          placeholder="Outras informações sobre a blusa..."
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
          {blusaInicial ? 'Salvar alterações' : 'Adicionar blusa'}
        </button>
      </div>
    </form>
  )
}

export default BlusaForm
