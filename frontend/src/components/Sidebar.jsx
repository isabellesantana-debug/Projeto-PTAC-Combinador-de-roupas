
const categorias = [
  'Parte de cima',
  'Parte de baixo',
  'Peça única',
  'Agasalhos',
  'Calçados',
  'Acessórios',
  'Outros',
]

function Sidebar({ secaoAtiva, setSecaoAtiva }) {
  const menus = [
    { id: 'inicio', nome: 'Início', icone: '⌂' },
    { id: 'todas', nome: 'Todas as roupas', icone: '♧' },
    { id: 'favoritas', nome: 'Favoritas', icone: '♡' },
    {
      id: 'arquivadas',
      nome: 'Indisponíveis',
      icone: '▤',
    },
    { id: 'combinacoes', nome: 'Combinações', icone: '◇' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Closet</h2>
        <span>GUARDA-ROUPA DIGITAL</span>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-label">MENU</p>

        {menus.map((menu) => (
          <button
            key={menu.id}
            className={`sidebar-link ${secaoAtiva === menu.id ? 'active' : ''}`}
            onClick={() => setSecaoAtiva(menu.id)}
          >
            <span className="sidebar-icon">{menu.icone}</span>
            {menu.nome}
          </button>
        ))}
      </nav>

      <nav className="sidebar-categorias">
        <p className="sidebar-label">CATEGORIAS</p>

        {categorias.map((categoria) => (
          <button
            key={categoria}
            className={`sidebar-link ${
              secaoAtiva === `categoria:${categoria}` ? 'active' : ''
            }`}
            onClick={() => setSecaoAtiva(`categoria:${categoria}`)}
          >
            <span className="sidebar-icon">·</span>
            {categoria}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span>Combinador de Roupas</span>
        <small>PTAC4 · IFMS</small>
      </div>
    </aside>
  )
}

export default Sidebar
