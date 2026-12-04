
import { useState } from 'react'
import './App.css'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import RoupaForm from './components/RoupaForm'

const motivosIndisponibilidade = [
  'Para lavar',
  'No conserto',
  'Emprestada',
  'Outro',
]

function App() {
  const [secaoAtiva, setSecaoAtiva] = useState('inicio')
  const [roupas, setRoupas] = useState([])
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [roupaEmEdicao, setRoupaEmEdicao] = useState(null)

  const [roupaParaIndisponibilizar, setRoupaParaIndisponibilizar] =
    useState(null)
  const [motivoSelecionado, setMotivoSelecionado] = useState('Para lavar')
  const [outroMotivo, setOutroMotivo] = useState('')

  // Peças disponíveis e indisponíveis
  const roupasDisponiveis = roupas.filter((roupa) => !roupa.indisponivel)
  const roupasIndisponiveis = roupas.filter((roupa) => roupa.indisponivel)

  // Abre o formulário para cadastrar uma peça
  function adicionarRoupa() {
    setRoupaEmEdicao(null)
    setMostrarFormulario(true)
  }

  // Salva uma peça nova ou as alterações de uma peça existente
  function salvarRoupa(roupa) {
    if (roupaEmEdicao) {
      setRoupas((atuais) =>
        atuais.map((item) =>
          item.id === roupaEmEdicao.id
            ? {
                ...item,
                ...roupa,
              }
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

  // Abre a escolha do motivo da indisponibilidade
  function iniciarIndisponibilidade(roupa) {
    setRoupaParaIndisponibilizar(roupa.id)
    setMotivoSelecionado('Para lavar')
    setOutroMotivo('')
  }

  // Confirma a indisponibilidade e salva o motivo
  function confirmarIndisponibilidade(id) {
    const motivo =
      motivoSelecionado === 'Outro'
        ? outroMotivo.trim()
        : motivoSelecionado

    if (!motivo) {
      return
    }

    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === id
          ? {
              ...roupa,
              indisponivel: true,
              motivoIndisponibilidade: motivo,
            }
          : roupa
      )
    )

    setRoupaParaIndisponibilizar(null)
    setMotivoSelecionado('Para lavar')
    setOutroMotivo('')
  }

  // Restaura a peça para Todas as roupas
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

  // Exclui a peça definitivamente
  function excluirRoupa(id) {
    const confirmar = window.confirm(
      'Deseja excluir esta roupa definitivamente? Essa ação não poderá ser desfeita.'
    )

    if (!confirmar) return

    setRoupas((atuais) => atuais.filter((roupa) => roupa.id !== id))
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
              <strong>Motivo da indisponibilidade:</strong>{' '}
              {roupa.motivoIndisponibilidade || 'Não informado'}
            </p>
          )}

          <div className="roupa-acoes">
            {roupa.indisponivel ? (
              <>
                <button
                  className="btn-primary"
                  onClick={() => restaurarRoupa(roupa.id)}
                >
                  Restaurar roupa
                </button>

                <button
                  className="btn-danger"
                  onClick={() => excluirRoupa(roupa.id)}
                >
                  Excluir
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn-edit"
                  onClick={() => editarRoupa(roupa)}
                >
                  Editar
                </button>

                <button
                  className="btn-secondary"
                  onClick={() => iniciarIndisponibilidade(roupa)}
                >
                  Marcar indisponível
                </button>
              </>
            )}
          </div>

          {roupaParaIndisponibilizar === roupa.id && (
            <div className="roupa-detalhes motivo-form">
              <label htmlFor={`motivo-${roupa.id}`}>
                Motivo da indisponibilidade:
              </label>

              <select
                id={`motivo-${roupa.id}`}
                value={motivoSelecionado}
                onChange={(event) =>
                  setMotivoSelecionado(event.target.value)
                }
              >
                {motivosIndisponibilidade.map((motivo) => (
                  <option key={motivo} value={motivo}>
                    {motivo}
                  </option>
                ))}
              </select>

              {motivoSelecionado === 'Outro' && (
                <input
                  type="text"
                  value={outroMotivo}
                  onChange={(event) => setOutroMotivo(event.target.value)}
                  placeholder="Informe o motivo"
                  aria-label="Outro motivo da indisponibilidade"
                />
              )}

              <button
                className="btn-primary"
                onClick={() => confirmarIndisponibilidade(roupa.id)}
                disabled={
                  motivoSelecionado === 'Outro' && !outroMotivo.trim()
                }
              >
                Confirmar
              </button>

              <button
                className="btn-text"
                onClick={() => setRoupaParaIndisponibilizar(null)}
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </article>
    )
  }

  function renderizarLista(lista) {
    if (lista.length === 0) {
      return (
        <div className="lista-vazia">
          <h3>Nenhuma roupa encontrada</h3>
          <p>Quando houver peças nesta seção, elas aparecerão aqui.</p>
        </div>
      )
    }

    return (
      <div className="roupas-grid">
        {lista.map((roupa) => renderizarCard(roupa))}
      </div>
    )
  }

  const categoriaSelecionada = secaoAtiva.startsWith('categoria:')
    ? secaoAtiva.replace('categoria:', '')
    : null

  const roupasDaCategoria = roupasDisponiveis.filter(
    (roupa) => roupa.categoria === categoriaSelecionada
  )

  const ultimasRoupas = [...roupasDisponiveis].slice(-4).reverse()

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

                    <button className="btn-primary" onClick={adicionarRoupa}>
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
                      <div className="roupas-grid">
                        {ultimasRoupas.map((roupa) => renderizarCard(roupa))}
                      </div>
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

                    <button className="btn-primary" onClick={adicionarRoupa}>
                      + Adicionar roupa
                    </button>
                  </div>

                  {renderizarLista(roupasDisponiveis)}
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

                  {renderizarLista(roupasIndisponiveis)}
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

                    <button className="btn-primary" onClick={adicionarRoupa}>
                      + Adicionar roupa
                    </button>
                  </div>

                  {renderizarLista(roupasDaCategoria)}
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
