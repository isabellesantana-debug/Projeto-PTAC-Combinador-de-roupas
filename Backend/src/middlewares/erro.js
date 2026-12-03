export function erroHandler(err, req, res, next) {
  console.error(err);


  if (err.name === "ZodError" || err.issues) {
    return res.status(400).json({
      type: "VALIDATION_ERROR",
      message: "Dados inválidos na requisição",
      details: err.issues || err.errors
    });
  }

  if (err.code === "P2023") {
    return res.status(400).json({
      type: "INVALID_ID",
      message: "Identificador inválido"
    });
  }


  if (err.code === "P2025") {
    return res.status(404).json({
      type: "NOT_FOUND",
      message: "Registro não encontrado"
    });
  }

  const status = err.status || 500;
  const type = err.type || (status === 404 ? "NOT_FOUND" : status === 400 ? "BAD_REQUEST" : "INTERNAL_ERROR");
  const message = status >= 500 ? "Erro interno do servidor" : err.message;

  res.status(status).json({
    type,
    message,
    ...(err.details ? { details: err.details } : {})
  });
}
