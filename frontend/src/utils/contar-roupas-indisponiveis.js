export function contarRoupasIndisponiveis(roupas) {
  return roupas.filter((roupa) => roupa.indisponivel).length
}