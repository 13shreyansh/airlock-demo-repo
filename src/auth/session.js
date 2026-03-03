export function issueSessionToken(userId) {
  return `sess_${userId}_${Date.now()}`
}

export function verifySessionToken(token) {
  return typeof token === 'string' && token.startsWith('sess_')
}
