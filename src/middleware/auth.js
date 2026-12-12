import { auth } from 'express-oauth2-jwt-bearer'

export const checkJwt = auth({
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
  audience: process.env.AUTH0_AUDIENCE
})

export const isOwner = (req, res, next) => {
  // middleware che verifica se l'utente è il proprietario dell'applicazione(token valido e sub corrispondente a OWNER_ID)
  if (req.auth.payload.sub !== process.env.OWNER_ID) {
    // token valido ma utente sbagliato: 403, non 401
    return res.status(403).json({ error: 'Non autorizzato' })
  }
  next()
}
