import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import RoupaForm from './components/RoupaForm'
import RoupaList from './components/RoupaList'
import SearchBar from './components/SearchBar'
import { filtrarRoupas } from './utils/filtrar-roupas'

function App() {
  const [secaoAtiva, setSecaoAtiva] = useState('inicio')
  const [roupas, setRoupas] = useState([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [roupaEmEdicao, setRoupaEmEdicao] = useState(null)
  const [termoBusca, setTermoBusca] = useState('')
  const [roupaParaIndisponibilizar, setRoupaParaIndisponibilizar] = useState(null)
  const roupasDisponiveis = roupas.filter((roupa) => !roupa.indisponivel)
  const roupasIndisponiveis = roupas.filter((roupa) => roupa.indisponivel)

  const categoriaSelecionada = secaoAtiva.startsWith('categoria:')
    ? secaoAtiva.replace('categoria:', '')
    : null

  const roupasDaCategoria = roupasDisponiveis.filter(
    (roupa) => roupa.categoria === categoriaSelecionada
  )

  const roupasFiltradas = filtrarRoupas(roupasDisponiveis, termoBusca)
  const roupasDaCategoriaFiltradas = filtrarRoupas(
    roupasDaCategoria,
    termoBusca
  )

  const ultimasRoupas = [...roupasDisponiveis].slice(-4).reverse()

  function adicionarRoupa() {
    setRoupaEmEdicao(null)
    setMostrarFormulario(true)
  }

  function salvarRoupa(roupa) {
    if (roupaEmEdicao) {
      setRoupas((atuais) =>
        atuais.map((item) =>
          item.id === roupaEmEdicao.id
            ? { ...item, ...roupa }
            : item
        )
      )
    } else {
      setRoupas((atuais) => [
        ...atuais,
        {
          ...roupa,
          id: crypto.randomUUID(),
          indisponivel: false,
          motivoIndisponibilidade: '',
        },
      ])
    }

    setMostrarFormulario(false)
    setRoupaEmEdicao(null)
  }

  function editarRoupa(roupa) {
    setRoupaEmEdicao(roupa)
    setMostrarFormulario(true)
  }

  function cancelarFormulario() {
    setMostrarFormulario(false)
    setRoupaEmEdicao(null)
  }

  function iniciarIndisponibilidade(roupa) {
    setRoupaParaIndisponibilizar(roupa.id)
  }

  function confirmarIndisponibilidade(motivo) {
    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === roupaParaIndisponibilizar
          ? {
              ...roupa,
              indisponivel: true,
              motivoIndisponibilidade: motivo,
            }
          : roupa
      )
    )

    setRoupaParaIndisponibilizar(null)
  }

  function cancelarIndisponibilidade() {
    setRoupaParaIndisponibilizar(null)
  }

  function restaurarRoupa(id) {
    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === id
          ? {
              ...roupa,
              indisponivel: false,
              motivoIndisponibilidade: '',
            }
          : roupa
      )
    )
  }

  function excluirRoupa(id) {
    const confirmar = window.confirm(
      'Deseja excluir esta roupa definitivamente? Essa ação não poderá ser desfeita.'
    )

    if (!confirmar) return

    setRoupas((atuais) => atuais.filter((roupa) => roupa.id !== id))
  }

  const propriedadesDaLista = {
    onEditar: editarRoupa,
    onExcluir: excluirRoupa,
    onRestaurar: restaurarRoupa,
    onMarcarIndisponivel: iniciarIndisponibilidade,
    roupaParaIndisponibilizar,
    onConfirmarIndisponibilidade: confirmarIndisponibilidade,
    onCancelarIndisponibilidade: cancelarIndisponibilidade,
  }

  return (
    <div className="app-layout">
      <Sidebar
        secaoAtiva={secaoAtiva}
        setSecaoAtiva={setSecaoAtiva}
      />

      <div className="main-container">
        <Header secaoAtiva={secaoAtiva} />

        <main className="main-content">
          {mostrarFormulario ? (
            <RoupaForm
              key={roupaEmEdicao?.id || 'nova-roupa'}
              roupaInicial={roupaEmEdicao}
              onSubmit={salvarRoupa}
              onCancelar={cancelarFormulario}
            />
          ) : (
            <>
              {secaoAtiva === 'inicio' && (
                <section className="dashboard">
                  <div className="dashboard-intro">
                    <div>
                      <span className="dashboard-subtitle">
                        SEU ESPAÇO PESSOAL
                      </span>
                      <h2>Bem-vinda ao seu guarda-roupa!</h2>
                      <p>
                        Organize suas peças e acompanhe tudo o que você tem.
                      </p>
                    </div>

                    <button
                      className="btn-primary"
                      onClick={adicionarRoupa}
                    >
                      + Nova peça
                    </button>
                  </div>

                  <div className="dashboard-stats">
                    <div className="stat-card">
                      <span className="stat-icon">♧</span>
                      <div>
                        <p>Roupas disponíveis</p>
                        <strong>{roupasDisponiveis.length}</strong>
                      </div>
                    </div>

                    <div className="stat-card">
                      <span className="stat-icon">♡</span>
                      <div>
                        <p>Favoritas</p>
                        <strong>0</strong>
                      </div>
                    </div>

                    <div className="stat-card">
                      <span className="stat-icon">▤</span>
                      <div>
                        <p>Indisponíveis</p>
                        <strong>{roupasIndisponiveis.length}</strong>
                      </div>
                    </div>

                    <div className="stat-card">
                      <span className="stat-icon">◇</span>
                      <div>
                        <p>Combinações</p>
                        <strong>0</strong>
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-recent">
                    <div className="section-heading">
                      <div>
                        <span className="dashboard-subtitle">SEU ACERVO</span>
                        <h2>Adicionadas recentemente</h2>
                      </div>

                      <button
                        className="btn-text"
                        onClick={() => setSecaoAtiva('todas')}
                      >
                        Ver todas
                      </button>
                    </div>

                    {ultimasRoupas.length > 0 ? (
                      <RoupaList
                        roupas={ultimasRoupas}
                        {...propriedadesDaLista}
                      />
                    ) : (
                      <div className="lista-vazia">
                        <span className="empty-icon">♧</span>
                        <h3>Seu guarda-roupa está esperando por você</h3>
                        <p>
                          Adicione sua primeira peça para começar a organizar
                          suas roupas.
                        </p>
                        <button
                          className="btn-primary"
                          onClick={adicionarRoupa}
                        >
                          Adicionar primeira roupa
                        </button>
                      </div>
                    )}
                  </div>
                </section>
              )}

              {secaoAtiva === 'todas' && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">SEU ACERVO</span>
                      <h2>Todas as minhas roupas</h2>
                      <p>
                        {roupasDisponiveis.length} peça(s) disponível(is)
                      </p>
                    </div>

                    <button
                      className="btn-primary"
                      onClick={adicionarRoupa}
                    >
                      + Adicionar roupa
                    </button>
                  </div>

                  <SearchBar
                    valor={termoBusca}
                    onChange={setTermoBusca}
                  />

                  <RoupaList
                    roupas={roupasFiltradas}
                    {...propriedadesDaLista}
                  />
                </section>
              )}

              {secaoAtiva === 'arquivadas' && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">
                        FORA DE USO NO MOMENTO
                      </span>
                      <h2>Roupas indisponíveis</h2>
                      <p>
                        {roupasIndisponiveis.length} peça(s) indisponível(is)
                      </p>
                    </div>
                  </div>

                  <RoupaList
                    roupas={roupasIndisponiveis}
                    {...propriedadesDaLista}
                  />
                </section>
              )}

              {categoriaSelecionada && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">CATEGORIA</span>
                      <h2>{categoriaSelecionada}</h2>
                      <p>
                        {roupasDaCategoria.length} peça(s) nesta categoria
                      </p>
                    </div>

                    <button
                      className="btn-primary"
                      onClick={adicionarRoupa}
                    >
                      + Adicionar roupa
                    </button>
                  </div>

                  <SearchBar
                    valor={termoBusca}
                    onChange={setTermoBusca}
                  />

                  <RoupaList
                    roupas={roupasDaCategoriaFiltradas}
                    {...propriedadesDaLista}
                  />
                </section>
              )}

              {secaoAtiva === 'favoritas' && (
                <section className="lista-vazia">
                  <h2>Peças favoritas</h2>
                  <p>
                    A funcionalidade de favoritas será implementada depois.
                  </p>
                </section>
              )}

              {secaoAtiva === 'combinacoes' && (
                <section className="lista-vazia">
                  <h2>Minhas combinações</h2>
                  <p>
                    A funcionalidade de combinações será implementada depois.
                  </p>
                </section>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
