// Seed per la generazione di Clienti casuali.

import 'dotenv/config'
import { fakerIT } from '@faker-js/faker'
import prisma from '../src/lib/prisma.js'

const CLIENTS_COUNT = 10
const clients = []
for (let i = 0; i < CLIENTS_COUNT; i++) {
  clients.push({
    name: fakerIT.person.firstName(),
    surname: fakerIT.person.lastName(),
    cellular: fakerIT.helpers.maybe(() => '3' + fakerIT.string.numeric(9)), // cellulare e note sono facoltativi
    note: fakerIT.helpers.maybe(() => fakerIT.lorem.sentence())
  })
}

await prisma.client.deleteMany() // Permette di riutilizzare il seed ed evitare raddoppi
await prisma.client.createMany({
  data: clients
})
console.log(`Il seed ha aggiunto ${clients.length} clienti`)

await prisma.$disconnect() // Chiude la connessione per evitare il blocco del terminale
