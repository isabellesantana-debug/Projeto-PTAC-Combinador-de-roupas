
import RoupaCard from './RoupaCard'

function RoupaList({ roupas, onEditar, onExcluir }) {
  if (roupas.length === 0) {
    return (
      <div className="lista-vazia">
        <h3>Nenhuma roupa cadastrada</h3>
        <p>Adicione sua primeira peça para começar a organizar seu guarda-roupa.</p>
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
        />
      ))}
    </div>
  )
}

export default RoupaList
