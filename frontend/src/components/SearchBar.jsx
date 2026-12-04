
function SearchBar({ valor, onChange }) {
  return (
    <div className="busca-container">
      <input
        type="search"
        placeholder="Buscar roupa pelo nome..."
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Buscar roupas pelo nome"
      />
    </div>
  )
}

export default SearchBar
