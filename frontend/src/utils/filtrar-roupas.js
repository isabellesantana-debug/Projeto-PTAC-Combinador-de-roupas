import { normalizarTexto } from './normalizar-texto'

export function filtrarRoupas(roupas, termo) {
  const busca = normalizarTexto(termo)

  if (!busca) return roupas

  return roupas.filter((roupa) =>
    normalizarTexto(roupa.nome).includes(busca)
  )
}