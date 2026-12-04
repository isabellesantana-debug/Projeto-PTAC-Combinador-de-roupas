
import IndisponibilidadeForm from './IndisponibilidadeForm'

function RoupaCard({
  roupa,
  onEditar,
  onExcluir,
  onRestaurar,
  onMarcarIndisponivel,
  mostrarMotivo,
  onConfirmarIndisponibilidade,
  onCancelarIndisponibilidade,
}) {
  return (
    <article className="roupa-card">
      <div className="roupa-imagem">
        {roupa.imagemUrl ? (
          <img
            src={roupa.imagemUrl}
            alt={roupa.nome}
            onError={(event) => {
              event.currentTarget.style.display = 'none'
              event.currentTarget.nextElementSibling.style.display = 'flex'
            }}
          />
        ) : null}

        <div
          className="imagem-placeholder"
          style={{ display: roupa.imagemUrl ? 'none' : 'flex' }}
        >
          <span>Imagem não disponível</span>
        </div>
      </div>

      <div className="roupa-info">
        <span className="roupa-categoria">{roupa.categoria}</span>

        <h3>{roupa.nome}</h3>

        <div className="roupa-detalhes">
          <p><strong>Tipo:</strong> {roupa.tipo}</p>
          <p><strong>Cor:</strong> {roupa.cor}</p>
          <p><strong>Estampa:</strong> {roupa.estampa || 'Lisa'}</p>
        </div>

        {roupa.descricao && (
          <p className="roupa-descricao">{roupa.descricao}</p>
        )}

        {roupa.indisponivel && (
          <p className="roupa-descricao">
            <strong>Motivo da indisponibilidade:</strong>{' '}
            {roupa.motivoIndisponibilidade || 'Não informado'}
          </p>
        )}

        <div className="roupa-acoes">
          {roupa.indisponivel ? (
            <>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onRestaurar(roupa.id)}
              >
                Restaurar roupa
              </button>

              <button
                type="button"
                className="btn-danger"
                onClick={() => onExcluir(roupa.id)}
              >
                Excluir
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn-edit"
                onClick={() => onEditar(roupa)}
              >
                Editar
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => onMarcarIndisponivel(roupa)}
              >
                Marcar indisponível
              </button>
            </>
          )}
        </div>

        {mostrarMotivo && (
          <IndisponibilidadeForm
            onConfirmar={onConfirmarIndisponibilidade}
            onCancelar={onCancelarIndisponibilidade}
          />
        )}
      </div>
    </article>
  )
}

export default RoupaCard
