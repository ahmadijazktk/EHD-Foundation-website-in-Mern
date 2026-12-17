// Definitions of the three public forms: ID letter, field labels and allowed values.
// Field keys match the React forms in client/src/pages.
export const FORM_TYPES = {
  donation: {
    letter: 'D',
    title: 'Donation',
    nameField: 'name',
    fields: { name: 'Name', phone: 'Phone Number', email: 'Email', occupation: 'Occupation', paymentMethod: 'Payment Method' },
    choices: { paymentMethod: ['Pay Online', 'Cash', 'Pay Through Cheque'] },
  },
  volunteer: {
    letter: 'V',
    title: 'Volunteer',
    nameField: 'name',
    fields: { name: 'Full Name', email: 'Email', phone: 'Phone Number', education: 'Education' },
    choices: { education: ['Graduate', 'Undergraduate'] },
  },
  collaboration: {
    letter: 'C',
    title: 'Collaboration',
    nameField: 'organization',
    fields: { organization: 'Organization Name', email: 'Email', phone: 'Phone Number' },
    choices: {},
  },
};

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v) => {
  const digits = v.replace(/\D/g, '');
  return /^[+\d][\d\s()-]*$/.test(v) && digits.length >= 7 && digits.length <= 15;
};

// Returns { data } with only the known, trimmed fields, or { errors } keyed by field.
export function cleanSubmission(type, body) {
  const form = FORM_TYPES[type];
  const data = {};
  const errors = {};
  for (const [key, label] of Object.entries(form.fields)) {
    const raw = body?.[key];
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (!value) errors[key] = `${label} is required.`;
    else if (value.length > 200) errors[key] = `${label} is too long.`;
    else if (key === 'email' && !isEmail(value)) errors[key] = 'Invalid email address.';
    else if (key === 'phone' && !isPhone(value)) errors[key] = 'Invalid phone number.';
    else if (form.choices[key] && !form.choices[key].includes(value)) errors[key] = `Invalid ${label}.`;
    data[key] = value;
  }
  return Object.keys(errors).length ? { errors } : { data };
}
