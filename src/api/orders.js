import { query } from '../db/client.js'
import { toCents } from '../utils/money.js'

export async function createOrder(req) {
  const { userId, amount, itemId } = req.body
  const cents = toCents(amount)
  await query('INSERT INTO orders (user_id, item_id, amount_cents) VALUES ($1, $2, $3)', [userId, itemId, cents])
  return { ok: true }
}
