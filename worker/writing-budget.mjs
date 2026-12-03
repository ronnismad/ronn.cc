// One global reservation ledger for this feature. It never receives an IP address,
// test response or learner identifier. Failed inferences keep their reservation.
const dailyAllowance = 8000;

export class WritingBudget {
  constructor(ctx) {
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS allowance (id INTEGER PRIMARY KEY, day TEXT NOT NULL, units INTEGER NOT NULL)');
  }

  fetch(request) {
    const units = Number(new URL(request.url).searchParams.get('units'));
    if (!Number.isSafeInteger(units) || units < 1 || units > dailyAllowance) return new Response(null, { status: 400 });
    const day = new Date().toISOString().slice(0, 10);
    const accepted = this.sql.exec(
      `INSERT INTO allowance (id, day, units) VALUES (1, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         day = excluded.day,
         units = CASE WHEN allowance.day = excluded.day THEN allowance.units + excluded.units ELSE excluded.units END
       WHERE allowance.day != excluded.day OR allowance.units + excluded.units <= ?
       RETURNING units`,
      day, units, dailyAllowance
    ).toArray().length === 1;
    return new Response(null, { status: accepted ? 204 : 429 });
  }
}
