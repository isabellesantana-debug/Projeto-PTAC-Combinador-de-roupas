
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Erro padronizado da API
export class ApiError extends Error {
  constructor(message, status, statusText, type, details) {
    super(message)

    this.name = 'ApiError'
    this.status = status
    this.statusText = statusText
    this.type = type
    this.details = details
  }
}

async function requisicao(endpoint, opcoes = {}) {
  let resposta

  try {
    resposta = await fetch(`${API_URL}${endpoint}`, {
      ...opcoes,
      headers: {
        'Content-Type': 'application/json',
        ...opcoes.headers,
      },
    })
  } catch (erro) {
    // Não transforma cancelamentos em erros de conexão
    if (erro.name === 'AbortError') {
      throw erro
    }

    // Falha de conexão ou servidor inacessível
    if (erro instanceof TypeError) {
      throw new ApiError(
        'Não foi possível conectar ao servidor. Verifique sua conexão.',
        0,
        'Network Error',
        'NETWORK_ERROR'
      )
    }

    throw erro
  }

  if (!resposta.ok) {
    let erro

    try {
      erro = await resposta.json()
    } catch {
      erro = null
    }

    throw new ApiError(
      erro?.message ||
      erro?.erro ||
      `Erro na requisição: ${resposta.status}`,
      resposta.status,
      resposta.statusText,
      erro?.type,
      erro?.details
    )
  }

  if (resposta.status === 204) {
    return null
  }

  return resposta.json()
}

export function apiGet(endpoint, opcoes = {}) {
  return requisicao(endpoint, {
    ...opcoes,
    method: 'GET',
  })
}

export function apiPost(endpoint, dados, opcoes = {}) {
  return requisicao(endpoint, {
    ...opcoes,
    method: 'POST',
    body: JSON.stringify(dados),
  })
}

export function apiPut(endpoint, dados, opcoes = {}) {
  return requisicao(endpoint, {
    ...opcoes,
    method: 'PUT',
    body: JSON.stringify(dados),
  })
}

export function apiPatch(endpoint, dados, opcoes = {}) {
  return requisicao(endpoint, {
    ...opcoes,
    method: 'PATCH',
    body: JSON.stringify(dados),
  })
}

export function apiDelete(endpoint, opcoes = {}) {
  return requisicao(endpoint, {
    ...opcoes,
    method: 'DELETE',
  })
}
