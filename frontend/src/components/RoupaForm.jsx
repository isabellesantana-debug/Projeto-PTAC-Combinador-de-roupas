
import { useState } from 'react'

const formularioVazio = {
  nome: '',
  categoria: '',
  tipo: '',
  cor: '',
  estampa: '',
  descricao: '',
  imagemUrl: '',
}

const categorias = [
  'Parte de cima',
  'Parte de baixo',
  'Peça única',
  'Agasalhos',
  'Calçados',
  'Acessórios',
  'Outros',
]

function RoupaForm({ roupaInicial, onSubmit, onCancelar }) {
  const [formulario, setFormulario] = useState(() => ({
    ...formularioVazio,
    nome: roupaInicial?.nome ?? '',
    categoria: roupaInicial?.categoria ?? '',
    tipo: roupaInicial?.tipo ?? '',
    cor: roupaInicial?.cor ?? '',
    estampa: roupaInicial?.estampa ?? '',
    descricao: roupaInicial?.descricao ?? '',
    imagemUrl: roupaInicial?.imagemUrl ?? '',
  }))

  const [erro, setErro] = useState('')

  function atualizarCampo(event) {
    const { name, value } = event.target

    setFormulario((atual) => ({
      ...atual,
      [name]: value,
    }))

    setErro('')
  }

  function enviarFormulario(event) {
    event.preventDefault()

    if (
      !formulario.nome.trim() ||
      !formulario.categoria ||
      !formulario.tipo.trim() ||
      !formulario.cor.trim()
    ) {
      setErro('Preencha todos os campos obrigatórios.')
      return
    }

    const roupa = {
      ...formulario,
      nome: formulario.nome.trim(),
      categoria: formulario.categoria,
      tipo: formulario.tipo.trim(),
      cor: formulario.cor.trim(),
      estampa: formulario.estampa.trim() || 'Lisa',
      descricao: formulario.descricao.trim(),
      imagemUrl: formulario.imagemUrl.trim(),
    }

    onSubmit(roupa)
  }

  return (
    <form className="roupa-form" onSubmit={enviarFormulario} noValidate>
      <div className="form-heading">
        <div>
          <span className="form-subtitle">
            {roupaInicial ? 'EDIÇÃO DE PEÇA' : 'CADASTRO DE PEÇA'}
          </span>
          <h2>{roupaInicial ? 'Editar roupa' : 'Adicionar nova roupa'}</h2>
          <p>Preencha as informações da peça abaixo.</p>
        </div>
      </div>

      <div className="form-grid">
        <label>
          Nome da roupa <span className="required">*</span>
          <input
            name="nome"
            value={formulario.nome}
            onChange={atualizarCampo}
            placeholder="Ex.: Camiseta básica"
            required
            lang="pt-BR"
          />
        </label>

        <label>
          Categoria <span className="required">*</span>
          <select
            name="categoria"
            value={formulario.categoria}
            onChange={atualizarCampo}
            required
          >
            <option value="">Selecione uma categoria</option>
            {categorias.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </label>

        <label>
          Tipo de peça <span className="required">*</span>
          <input
            name="tipo"
            value={formulario.tipo}
            onChange={atualizarCampo}
            placeholder="Ex.: Camiseta, calça jeans, vestido..."
            required
            lang="pt-BR"
          />
        </label>

        <label>
          Cor <span className="required">*</span>
          <input
            name="cor"
            value={formulario.cor}
            onChange={atualizarCampo}
            placeholder="Ex.: Preto"
            required
            lang="pt-BR"
          />
        </label>

        <label>
          Estampa
          <input
            name="estampa"
            value={formulario.estampa}
            onChange={atualizarCampo}
            placeholder="Ex.: Bolinhas, floral, listrada..."
            lang="pt-BR"
          />
          <span className="field-hint">Se deixar vazio, será considerada lisa.</span>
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
          <span className="field-hint">Cole o endereço de uma imagem da peça.</span>
        </label>
      </div>

      <label>
        Descrição
        <textarea
          name="descricao"
          value={formulario.descricao}
          onChange={atualizarCampo}
          placeholder="Adicione outras informações sobre a peça..."
          rows="4"
          lang="pt-BR"
          spellCheck="true"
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
          {roupaInicial ? 'Salvar alterações' : 'Adicionar roupa'}
        </button>
      </div>
    </form>
  )
}

export default RoupaForm
