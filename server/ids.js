// Reference IDs: HD-<letter>-<DDMMYYYY>-<NN>, e.g. HD-D-17122026-01 is the first
// donation on 17 December 2026. Dates use Pakistan time. The counter restarts
// each day for each form and grows past 2 digits on its own (…-99, …-100).
const TZ = 'Asia/Karachi';

export function pkDateParts(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day), dateKey: `${parts.day}${parts.month}${parts.year}` };
}

export async function nextCode(db, letter, dateKey) {
  // Atomic increment: two submissions at the same moment can never get the same number.
  const counter = await db.collection('counters').findOneAndUpdate(
    { _id: `${letter}-${dateKey}` },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' },
  );
  return `HD-${letter}-${dateKey}-${String(counter.seq).padStart(2, '0')}`;
}
