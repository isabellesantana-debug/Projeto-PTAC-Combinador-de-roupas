
function Header({ secaoAtiva, onAdicionar }) {
  const titulos = {
    inicio: 'Meu guarda-roupa',
    todas: 'Todas as roupas',
    favoritas: 'Minhas favoritas',
    arquivadas: 'Roupas arquivadas',
    combinacoes: 'Minhas combinações',
  }

  return (
    <header className="content-header">
      <div>
        <h1>{titulos[secaoAtiva] || 'Meu guarda-roupa'}</h1>
        <p>Organize suas peças e descubra novas combinações.</p>
      </div>

      <button className="btn-primary" onClick={onAdicionar}>
        + Adicionar roupa
      </button>
    </header>
  )
}

export default Header
