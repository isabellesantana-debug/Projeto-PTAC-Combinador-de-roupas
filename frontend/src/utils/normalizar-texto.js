export function normalizarTexto(texto) {
  if (typeof texto !== 'string') {
    throw new Error('O valor precisa ser um texto.')
  }

  return texto.trim().toLowerCase()
}