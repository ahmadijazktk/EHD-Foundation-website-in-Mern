export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export const isPhone = (v) => {
  const digits = v.replace(/\D/g, '');
  return /^[+\d][\d\s()-]*$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15;
};

export const required = (msg) => [(v) => v.trim().length > 0, msg];

// rules: { field: [ [testFn, message], ... ] } – first failing check wins.
export function validate(values, rules) {
  const errors = {};
  for (const [field, checks] of Object.entries(rules)) {
    const v = (values[field] ?? '').toString();
    for (const [test, msg] of checks) {
      if (!test(v)) { errors[field] = msg; break; }
    }
  }
  return errors;
}
