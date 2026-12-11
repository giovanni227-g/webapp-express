export function validateClient(req, res, next) {
  const { name, surname } = req.body ?? {}
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Il nome è obbligatorio' })
  }
  if (typeof surname !== 'string' || surname.trim() === '') {
    return res.status(400).json({ error: 'Il cognome è obbligatorio' })
  }
  next()
}
export function validateClientUpdate(req, res, next) {
  const { name, surname } = req.body ?? {}
  if (name !== undefined && name.trim() === '') {
    return res.status(400).json({ error: 'Il nome non può essere vuoto' })
  }
  if (surname !== undefined && surname.trim() === '') {
    return res.status(400).json({ error: 'Il cognome non può essere vuoto' })
  }
  next()
}
