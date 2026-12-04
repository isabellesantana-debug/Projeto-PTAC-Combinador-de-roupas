import { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from './api'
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
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)
const [atualizandoIndisponibilidade, setAtualizandoIndisponibilidade] = useState(false)
const [excluindoId, setExcluindoId] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function carregarRoupas() {
      try {
        setCarregando(true)
        setErro('')

        const resposta = await apiGet('/api/v1/roupas', {
          signal: controller.signal
        })

        const dados = Array.isArray(resposta) ? resposta : resposta?.data

        if (!Array.isArray(dados)) {
          throw new Error('A resposta da API não contém uma lista de roupas.')
        }

        setRoupas(dados)
      } catch (erro) {
        if (erro.name !== 'AbortError') {
          setErro(erro.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false)
        }
      }
    }

    carregarRoupas()

    return () => controller.abort()
  }, [])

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

  const ultimasRoupas = roupasDisponiveis.slice(0, 4)

  function adicionarRoupa() {
    setRoupaEmEdicao(null)
    setMostrarFormulario(true)
  }

  async function salvarRoupa(roupa) {
    if (salvando) return

    setSalvando(true)

    try {
      setErro('')

      if (roupaEmEdicao) {
        const atualizada = await apiPut(
          `/api/v1/roupas/${roupaEmEdicao.id}`,
          roupa
        )

        setRoupas((atuais) =>
          atuais.map((item) =>
            item.id === roupaEmEdicao.id ? atualizada : item
          )
        )
      } else {
        const criada = await apiPost('/api/v1/roupas', roupa)

        setRoupas((atuais) => [criada, ...atuais])
      }

      setMostrarFormulario(false)
      setRoupaEmEdicao(null)
    } catch (erro) {
      setErro(erro.message)
    } finally {
      setSalvando(false)
    }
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

  async function confirmarIndisponibilidade(motivo) {
    if (atualizandoIndisponibilidade) return

    setAtualizandoIndisponibilidade(true)

    try {
      setErro('')

      const atualizada = await apiPatch(
        `/api/v1/roupas/${roupaParaIndisponibilizar}`,
        {
          indisponivel: true,
          motivoIndisponibilidade: motivo
        }
      )

      setRoupas((atuais) =>
        atuais.map((roupa) =>
          roupa.id === roupaParaIndisponibilizar
            ? atualizada
            : roupa
        )
      )

      setRoupaParaIndisponibilizar(null)
    } catch (erro) {
      setErro(erro.message)
    } finally {
      setAtualizandoIndisponibilidade(false)
    }
  }

  function cancelarIndisponibilidade() {
    setRoupaParaIndisponibilizar(null)
  }

  async function restaurarRoupa(id) {
    if (atualizandoIndisponibilidade) return

    setAtualizandoIndisponibilidade(true)

    try {
      setErro('')

      const atualizada = await apiPatch(`/api/v1/roupas/${id}`, {
        indisponivel: false,
        motivoIndisponibilidade: ''
      })

      setRoupas((atuais) =>
        atuais.map((roupa) =>
          roupa.id === id ? atualizada : roupa
        )
      )
    } catch (erro) {
      setErro(erro.message)
    } finally {
      setAtualizandoIndisponibilidade(false)
    }
  }

  async function excluirRoupa(id) {
    if (excluindoId === id) return

    const confirmar = window.confirm(
      'Deseja excluir esta roupa definitivamente? Essa ação não poderá ser desfeita.'
    )

    if (!confirmar) return

    setExcluindoId(id)

    try {
      setErro('')

      await apiDelete(`/api/v1/roupas/${id}`)

      setRoupas((atuais) =>
        atuais.filter((roupa) => roupa.id !== id)
      )
    } catch (erro) {
      setErro(erro.message)
    } finally {
      setExcluindoId(null)
    }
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
          {carregando && <p>Carregando suas roupas...</p>}

          {erro && (
            <p role="alert" className="mensagem-erro">{erro}</p>
          )}

          {salvando && <p>Salvando roupa...</p>}

          {atualizandoIndisponibilidade && (
            <p>Atualizando disponibilidade...</p>
          )}

          {excluindoId && <p>Excluindo roupa...</p>}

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
                      <span className="stat-icon">▤</span>
                      <div>
                        <p>Indisponíveis</p>
                        <strong>{roupasIndisponiveis.length}</strong>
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
            </>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
