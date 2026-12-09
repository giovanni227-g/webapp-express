import prisma from '../lib/prisma.js'

export async function index(req, res) {
  const clients = await prisma.client.findMany()
  res.json(clients)
}

export async function show(req, res) {   
  const clientId = Number(req.params.id) // L'id arriva dall'URL come testo: va convertito in numero
  const client = await prisma.client.findUnique({
    where: { id: clientId }
  })
  // findUnique restituisce null se il cliente non esiste: rispondiamo 404 invece di inviare un JSON vuoto
  if (!client) {
    return res.status(404).json({ error: 'Cliente non trovato' })
  }
  res.json(client)
}
