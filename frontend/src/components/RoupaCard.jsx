
function RoupaCard({ roupa, onEditar, onExcluir }) {
  return (
    <article className="roupa-card">
      <div className="roupa-imagem">
        {roupa.imagemUrl ? (
          <img src={roupa.imagemUrl} alt={roupa.nome} />
        ) : (
          <div className="imagem-placeholder">
            <span>Sem imagem</span>
          </div>
        )}
      </div>

      <div className="roupa-info">
        <span className="roupa-categoria">{roupa.categoria}</span>

        <h3>{roupa.nome}</h3>

        <p>{roupa.tipo} · {roupa.cor}</p>

        <span className="roupa-estampa">{roupa.estampa || 'Lisa'}</span>

        {roupa.descricao && (
          <p className="roupa-descricao">{roupa.descricao}</p>
        )}

        <div className="roupa-acoes">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onEditar(roupa)}
          >
            Editar
          </button>

          <button
            type="button"
            className="btn-danger"
            onClick={() => onExcluir(roupa)}
          >
            Excluir
          </button>
        </div>
      </div>
    </article>
  )
}

export default RoupaCard
