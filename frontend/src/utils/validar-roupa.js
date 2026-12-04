export function validarRoupa(roupa) {
  const camposObrigatorios = ['nome', 'categoria', 'tipo', 'cor']

  return camposObrigatorios.every((campo) =>
    roupa[campo]?.trim()
  )
}