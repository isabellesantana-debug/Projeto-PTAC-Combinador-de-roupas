
function Header({ secaoAtiva }) {
  const titulos = {
    inicio: {
      titulo: 'Meu Guarda-Roupa',
      descricao: 'Um espaço para organizar suas peças e explorar seu estilo.',
    },
    todas: {
      titulo: 'Todas as roupas',
      descricao: 'Visualize e gerencie todas as peças do seu guarda-roupa.',
    },
    favoritas: {
      titulo: 'Minhas favoritas',
      descricao: 'Suas peças preferidas reunidas em um só lugar.',
    },
    arquivadas: {
      titulo: 'Roupas indisponíveis',
      descricao: 'Peças que não podem ser utilizadas no momento.',
    },
    combinacoes: {
      titulo: 'Minhas combinações',
      descricao: 'Organize suas peças em diferentes combinações.',
    },
  }

  const categoria = secaoAtiva.startsWith('categoria:')
    ? secaoAtiva.replace('categoria:', '')
    : null

  const atual = categoria
    ? {
        titulo: categoria,
        descricao: `Confira as peças cadastradas na categoria ${categoria.toLowerCase()}.`,
      }
    : titulos[secaoAtiva] || titulos.inicio

  return (
    <header className="content-header">
      <div>
        <span className="header-subtitle">COMBINADOR DE ROUPAS</span>
        <h1>{atual.titulo}</h1>
        <p>{atual.descricao}</p>
      </div>
    </header>
  )
}

export default Header
