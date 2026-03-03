import { query } from '../db/client.js'

export async function reconcileAccount(accountId) {
  const tx = await query('SELECT id, amount_cents FROM ledger WHERE account_id = $1', [accountId])
  const total = tx.rows.reduce((sum, row) => sum + row.amount_cents, 0)
  await query('UPDATE accounts SET balance_cents = $1 WHERE id = $2', [total, accountId])
  return total
}
