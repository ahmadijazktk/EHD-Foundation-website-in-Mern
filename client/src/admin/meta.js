// Display info for each form in the dashboard. Keys match server/forms.js.
export const FORM_META = {
  donation: {
    label: 'Donation',
    title: 'Donation Forms',
    icon: 'heart',
    letter: 'D',
    nameLabel: 'Name',
    extra: { key: 'paymentMethod', label: 'Payment Method' },
    fields: { name: 'Name', phone: 'Phone Number', email: 'Email', occupation: 'Occupation', paymentMethod: 'Payment Method' },
  },
  volunteer: {
    label: 'Volunteer',
    title: 'Volunteer Forms',
    icon: 'hands',
    letter: 'V',
    nameLabel: 'Full Name',
    extra: { key: 'education', label: 'Education' },
    fields: { name: 'Full Name', email: 'Email', phone: 'Phone Number', education: 'Education' },
  },
  collaboration: {
    label: 'Collaboration',
    title: 'Collaboration Forms',
    icon: 'handshake',
    letter: 'C',
    nameLabel: 'Organization',
    extra: null,
    fields: { organization: 'Organization Name', email: 'Email', phone: 'Phone Number' },
  },
};

export const FORM_TYPES = Object.keys(FORM_META);

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const TZ = 'Asia/Karachi';
export const fmtDay = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const fmtTime = (iso) =>
  new Date(iso).toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
export const fmtDateTime = (iso) =>
  new Date(iso).toLocaleString('en-GB', { timeZone: TZ, day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
