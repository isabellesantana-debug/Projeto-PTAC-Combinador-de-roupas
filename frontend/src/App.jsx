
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

  const roupasAtivas = roupas.filter((roupa) => !roupa.arquivada)
  const roupasArquivadas = roupas.filter((roupa) => roupa.arquivada)

  function adicionarRoupa() {
    setRoupaEmEdicao(null)
    setMostrarFormulario(true)
  }

  function salvarRoupa(roupa) {
    if (roupaEmEdicao) {
      setRoupas((atuais) =>
        atuais.map((item) =>
          item.id === roupaEmEdicao.id
            ? { ...roupa, id: item.id, arquivada: item.arquivada || false }
            : item
        )
      )
    } else {
      setRoupas((atuais) => [
        ...atuais,
        { ...roupa, id: crypto.randomUUID(), arquivada: false },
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

  function arquivarRoupa(id) {
    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === id ? { ...roupa, arquivada: true } : roupa
      )
    )
  }

  function restaurarRoupa(id) {
    setRoupas((atuais) =>
      atuais.map((roupa) =>
        roupa.id === id ? { ...roupa, arquivada: false } : roupa
      )
    )
  }

  function excluirRoupa(id) {
    setRoupas((atuais) => atuais.filter((roupa) => roupa.id !== id))
  }

  function renderizarCard(roupa, modo = 'normal') {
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

          <div className="roupa-acoes">
            {modo === 'arquivada' ? (
              <>
                <button
                  className="btn-edit"
                  onClick={() => restaurarRoupa(roupa.id)}
                >
                  Restaurar
                </button>

                <button
                  className="btn-danger"
                  onClick={() => {
                    if (window.confirm('Excluir esta roupa definitivamente?')) {
                      excluirRoupa(roupa.id)
                    }
                  }}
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
                  onClick={() => arquivarRoupa(roupa.id)}
                >
                  Arquivar
                </button>
              </>
            )}
          </div>
        </div>
      </article>
    )
  }

  const ultimasRoupas = [...roupasAtivas].slice(-4).reverse()

  function renderizarLista(lista, modo = 'normal') {
    return lista.length > 0 ? (
      <div className="roupas-grid">
        {lista.map((roupa) => renderizarCard(roupa, modo))}
      </div>
    ) : (
      <div className="lista-vazia">
        <h3>Nenhuma roupa encontrada</h3>
        <p>Quando houver peças nesta seção, elas aparecerão aqui.</p>
      </div>
    )
  }

  const categoriaSelecionada = secaoAtiva.startsWith('categoria:')
    ? secaoAtiva.replace('categoria:', '')
    : null

  const roupasDaCategoria = roupasAtivas.filter(
    (roupa) => roupa.categoria === categoriaSelecionada
  )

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
                        <strong>{roupasAtivas.length}</strong>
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
                      <p>{roupasAtivas.length} peça(s) cadastrada(s)</p>
                    </div>
                    <button className="btn-primary" onClick={adicionarRoupa}>
                      + Adicionar roupa
                    </button>
                  </div>

                  {renderizarLista(roupasAtivas)}
                </section>
              )}

              {secaoAtiva === 'arquivadas' && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">SEU ACERVO</span>
                      <h2>Roupas arquivadas</h2>
                      <p>{roupasArquivadas.length} peça(s) arquivada(s)</p>
                    </div>
                  </div>

                  {renderizarLista(roupasArquivadas, 'arquivada')}
                </section>
              )}

              {categoriaSelecionada && (
                <section>
                  <div className="section-heading">
                    <div>
                      <span className="dashboard-subtitle">CATEGORIA</span>
                      <h2>{categoriaSelecionada}</h2>
                      <p>{roupasDaCategoria.length} peça(s) nesta categoria</p>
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
                  <p>A funcionalidade de favoritas será implementada depois.</p>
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
