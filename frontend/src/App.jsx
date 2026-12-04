
import { useState } from 'react'
import './App.css'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import RoupaForm from './components/RoupaForm'

function App() {
  const [secaoAtiva, setSecaoAtiva] = useState('inicio')
  const [roupas, setRoupas] = useState([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [roupaEmEdicao, setRoupaEmEdicao] = useState(null)
  const [roupaParaArquivar, setRoupaParaArquivar] = useState(null)
  const [motivoSelecionado, setMotivoSelecionado] = useState('Para lavar')

  function adicionarRoupa() {
    setRoupaEmEdicao(null)
    setMostrarFormulario(true)
  }

  function salvarRoupa(roupa) {
    if (roupaEmEdicao) {
      setRoupas((atuais) =>
        atuais.map((item) =>
          item.id === roupaEmEdicao.id
            ? { ...roupa, id: item.id, indisponivel: item.indisponivel, motivoIndisponibilidade: item.motivoIndisponibilidade }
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

  function excluirRoupa(id) {
    setRoupas((atuais) => atuais.filter((roupa) => roupa.id !== id))
  }

  function arquivarRoupa(id) {
    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === id
          ? {
              ...roupa,
              indisponivel: true,
              motivoIndisponibilidade: motivoSelecionado,
            }
          : roupa
      )
    )

    setRoupaParaArquivar(null)
    setMotivoSelecionado('Para lavar')
  }

  function disponibilizarRoupa(id) {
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

  function renderizarCard(roupa) {
    return (
      <article className="roupa-card" key={roupa.id}>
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
              <strong>Indisponível:</strong> {roupa.motivoIndisponibilidade}
            </p>
          )}

          <div className="roupa-acoes">
            {roupa.indisponivel ? (
              <button
                className="btn-edit"
                onClick={() => disponibilizarRoupa(roupa.id)}
              >
                Disponibilizar roupa
              </button>
            ) : (
              <>
                <button
                  className="btn-edit"
                  onClick={() => editarRoupa(roupa)}
                >
                  Editar
                </button>

                <button
                  className="btn-edit"
                  onClick={() => {
                    setRoupaParaArquivar(roupa.id)
                    setMotivoSelecionado('Para lavar')
                  }}
                >
                  Marcar indisponível
                </button>
              </>
            )}

            <button
              className="btn-danger"
              onClick={() => excluirRoupa(roupa.id)}
            >
              Excluir
            </button>
          </div>

          {roupaParaArquivar === roupa.id && (
            <div className="roupa-detalhes">
              <label htmlFor={`motivo-${roupa.id}`}>
                Motivo da indisponibilidade:
              </label>

              <select
                id={`motivo-${roupa.id}`}
                value={motivoSelecionado}
                onChange={(event) => setMotivoSelecionado(event.target.value)}
              >
                <option>Para lavar</option>
                <option>No conserto</option>
                <option>Emprestada</option>
                <option>Outro</option>
              </select>

              <button
                className="btn-primary"
                onClick={() => arquivarRoupa(roupa.id)}
              >
                Confirmar
              </button>

              <button
                className="btn-text"
                onClick={() => setRoupaParaArquivar(null)}
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </article>
    )
  }

  const roupasDisponiveis = roupas.filter((roupa) => !roupa.indisponivel)
  const roupasArquivadas = roupas.filter((roupa) => roupa.indisponivel)
  const ultimasRoupas = [...roupasDisponiveis].slice(-4).reverse()

  return (
    <div className="app-layout">
      <Sidebar
        secaoAtiva={secaoAtiva}
        setSecaoAtiva={setSecaoAtiva}
      />

      <div className="main-container">
        <Header
          secaoAtiva={secaoAtiva}
          onAdicionar={adicionarRoupa}
        />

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
                      <span className="dashboard-subtitle">SEU ESPAÇO PESSOAL</span>
                      <h2>Bem-vinda ao seu guarda-roupa!</h2>
                      <p>
                        Organize suas peças e acompanhe tudo o que você tem.
                      </p>
                    </div>

                    <button className="btn-primary" onClick={adicionarRoupa}>
                      + Nova peça
                    </button>
                  </div>

                  <div className="dashboard-stats">
                    <div className="stat-card">
                      <span className="stat-icon">♧</span>
                      <div>
                        <p>Total de roupas</p>
                        <strong>{roupas.length}</strong>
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
                        <p>Arquivadas</p>
                        <strong>{roupasArquivadas.length}</strong>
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
                      <div className="roupas-grid">
                        {ultimasRoupas.map(renderizarCard)}
                      </div>
                    ) : (
                      <div className="lista-vazia">
                        <span className="empty-icon">♧</span>
                        <h3>Seu guarda-roupa está esperando por você</h3>
                        <p>
                          Adicione sua primeira peça para começar a organizar
                          suas roupas.
                        </p>
                        <button className="btn-primary" onClick={adicionarRoupa}>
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
                      <p>{roupasDisponiveis.length} peça(s) disponível(is)</p>
                    </div>
                  </div>

                  {roupasDisponiveis.length > 0 ? (
                    <div className="roupas-grid">
                      {roupasDisponiveis.map(renderizarCard)}
                    </div>
                  ) : (
                    <div className="lista-vazia">
                      <h3>Nenhuma roupa disponível</h3>
                      <p>Adicione uma peça ou consulte os itens arquivados.</p>
                      <button
                        className="btn-primary"
                        onClick={() => setSecaoAtiva('arquivadas')}
                      >
                        Ver arquivadas
                      </button>
                    </div>
                  )}
                </section>
              )}

              {secaoAtiva === 'favoritas' && (
                <section className="lista-vazia">
                  <h2>Peças favoritas</h2>
                  <p>A funcionalidade de favoritas será implementada depois.</p>
                </section>
              )}

              {secaoAtiva === 'arquivadas' && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">INDISPONÍVEIS</span>
                      <h2>Roupas arquivadas</h2>
                      <p>{roupasArquivadas.length} peça(s) indisponível(is)</p>
                    </div>
                  </div>

                  {roupasArquivadas.length > 0 ? (
                    <div className="roupas-grid">
                      {roupasArquivadas.map(renderizarCard)}
                    </div>
                  ) : (
                    <div className="lista-vazia">
                      <h3>Nenhuma roupa arquivada</h3>
                      <p>
                        As roupas marcadas como indisponíveis aparecerão aqui.
                      </p>
                    </div>
                  )}
                </section>
              )}

              {secaoAtiva === 'combinacoes' && (
                <section className="lista-vazia">
                  <h2>Minhas combinações</h2>
                  <p>A funcionalidade de combinações será implementada depois.</p>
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
