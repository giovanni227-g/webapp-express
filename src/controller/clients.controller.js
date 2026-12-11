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

export async function store(req, res) {
  const { name, surname, cellular, note } = req.body
  const newClient = await prisma.client.create({
    data: { name, surname, cellular, note }
  })
  res.status(201).json(newClient)
}

export async function update(req, res) {
  const clientId = Number(req.params.id)
  const { name, surname, cellular, note } = req.body
  const updatedClient = await prisma.client.update({
    where: { id: clientId },
    data: { name, surname, cellular, note }
  })
  res.json(updatedClient)
}
export async function destroy(req, res) {
  const clientId = Number(req.params.id)
  await prisma.client.delete({
    where: { id: clientId }
  })
  res.status(200).json({ message: 'Cliente Eliminato' })
}
