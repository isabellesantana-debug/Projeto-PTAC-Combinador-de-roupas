
import RoupaCard from './RoupaCard'

function RoupaList({
  roupas,
  onEditar,
  onExcluir,
  onRestaurar,
  onMarcarIndisponivel,
  roupaParaIndisponibilizar,
  onConfirmarIndisponibilidade,
  onCancelarIndisponibilidade,
}) {
  if (roupas.length === 0) {
    return (
      <div className="lista-vazia">
        <h3>Nenhuma roupa encontrada</h3>
        <p>Quando houver peças nesta seção, elas aparecerão aqui.</p>
      </div>
    )
  }

  return (
    <div className="roupas-grid">
      {roupas.map((roupa) => (
        <RoupaCard
          key={roupa.id}
          roupa={roupa}
          onEditar={onEditar}
          onExcluir={onExcluir}
          onRestaurar={onRestaurar}
          onMarcarIndisponivel={onMarcarIndisponivel}
          mostrarMotivo={roupaParaIndisponibilizar === roupa.id}
          onConfirmarIndisponibilidade={onConfirmarIndisponibilidade}
          onCancelarIndisponibilidade={onCancelarIndisponibilidade}
        />
      ))}
    </div>
  )
}

export default RoupaList
