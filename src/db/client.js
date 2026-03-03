export async function query(sql, params = []) {
  return { rows: [], sql, params }
}
