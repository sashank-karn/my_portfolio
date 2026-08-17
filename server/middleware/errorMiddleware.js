const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`)
  res.status(404)
  next(error)
}

const errorHandler = (error, req, res, next) => {
  const statusCode = res.statusCode >= 400 ? res.statusCode : error.statusCode || 500
  const isPayloadTooLarge = error.type === 'entity.too.large'
  const safeStatusCode = isPayloadTooLarge ? 413 : statusCode
  const message = isPayloadTooLarge
    ? 'Request is too large.'
    : safeStatusCode >= 500
      ? 'Something went wrong. Please try again later.'
      : error.message

  res.status(safeStatusCode).json({
    success: false,
    message
  })
}

export { notFound, errorHandler }
