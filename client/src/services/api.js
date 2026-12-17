// Form submission client.
// 1. The form is saved to our own API (MongoDB), which returns a reference ID
//    such as HD-D-17122026-01. These entries appear in the hidden /admin dashboard.
// 2. The form is emailed to the EHD inbox through Web3Forms (https://web3forms.com),
//    with the form name and reference ID in the subject.
// Either one succeeding counts as success, so a submission is never lost.
//
// The Web3Forms access key is public by design (it only allows sending to the inbox
// set in the Web3Forms dashboard).
const API_URL = import.meta.env.VITE_API_URL || ''; // same site by default (/api/...)
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '04dce34f-d62d-4fde-9256-2528f2cfbd13';
const EMAIL_ENDPOINT = 'https://api.web3forms.com/submit';

const FORMS = {
  donation: {
    title: 'DONATION FORM',
    nameField: 'name',
    labels: { name: 'Name', phone: 'Phone Number', email: 'Email', occupation: 'Occupation', paymentMethod: 'Payment Method' },
  },
  volunteer: {
    title: 'VOLUNTEER FORM',
    nameField: 'name',
    labels: { name: 'Full Name', email: 'Email', phone: 'Phone Number', education: 'Education' },
  },
  collaboration: {
    title: 'COLLABORATION FORM',
    nameField: 'organization',
    labels: { organization: 'Organization Name', email: 'Email', phone: 'Phone Number' },
  },
};

async function saveToDatabase(type, data) {
  const res = await fetch(`${API_URL}/api/forms/${type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.code) throw new Error(json.error || `Save failed (${res.status})`);
  return json.code;
}

async function sendEmail(form, data, code) {
  const who = data[form.nameField] || '';
  const payload = {
    access_key: ACCESS_KEY,
    subject: `${form.title}${code ? ` – ${code}` : ''} – New submission${who ? ` from ${who}` : ''}`,
    from_name: `EHD Website – ${form.title}`,
    'Form Submitted': form.title,
    'Reference ID': code || 'Not saved to dashboard',
  };
  if (data.email) payload.replyto = data.email;
  for (const [key, label] of Object.entries(form.labels)) {
    payload[label] = data[key] || '-';
  }
  payload['Submitted On'] = new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' });

  const res = await fetch(EMAIL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success !== true) throw new Error(json.message || `Email failed (${res.status})`);
}

export async function submitForm(type, data) {
  const form = FORMS[type];
  if (!form) throw new Error(`Unknown form type: ${type}`);

  let code = null;
  try {
    code = await saveToDatabase(type, data);
  } catch (err) {
    console.error('[form] could not save to dashboard:', err);
  }

  try {
    await sendEmail(form, data, code);
  } catch (err) {
    console.error('[form] could not send email:', err);
    if (!code) throw err; // neither worked
  }
  return { code };
}
