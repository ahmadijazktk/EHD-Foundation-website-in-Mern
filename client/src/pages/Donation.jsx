import FormPage, { AsideIntro, FormCard, HelpCard, Points } from '../components/forms/FormPage.jsx';
import { TextField, OptionGroup, SubmitButton, FormError, FormSuccess } from '../components/forms/Fields.jsx';
import CopyButton from '../components/CopyButton.jsx';
import Icon from '../components/Icon.jsx';
import { useForm } from '../hooks/useForm.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { submitForm } from '../services/api.js';
import { isEmail, isPhone, required } from '../utils/validators.js';
import { IMG } from '../data/site.js';

/* ---------- content from the donation template ---------- */
const SPONSORSHIPS = [
  { label: 'Educational Sponsorship of one Child', cost: '12,000', icon: ['M2 9l10-5 10 5-10 5L2 9Z', 'M6 11.5V16c3 2.5 9 2.5 12 0v-4.5'] },
  { label: 'Cost of one Medical Camp', cost: '50,000', icon: ['M6 3v6a4 4 0 0 0 8 0V3', 'M10 13v3a5 5 0 0 0 10 0v-3', 'M18 11a2 2 0 1 0 4 0 2 2 0 1 0-4 0'] },
  { label: 'Hand Pump', cost: '200,000–600,000', icon: ['M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z'] },
  { label: 'Goats for one Widow', cost: '40,000', icon: ['M3 20V9l4-3 4 3 3-2 3 2 4 2v9H3Z', 'M9 20v-5h4v5'] },
  { label: 'Rozgar Project', cost: '40,000', icon: ['M3 8h18v12H3V8Z', 'M8 8V5h8v3M3 13h18'] },
  { label: 'Food Package', cost: '8,000', icon: ['M5 8h14l-1 12H6L5 8Z', 'M9 8V6a3 3 0 0 1 6 0v2'] },
  { label: 'Qalam Quran Project', cost: '15,000', icon: ['M4 5c3-1.5 6-1.5 8 1 2-2.5 5-2.5 8-1v13c-3-1.5-6-1.5-8 1-2-2.5-5-2.5-8-1V5Z', 'M12 6v13'] },
];

const BANKS = [
  {
    name: 'The Bank of Punjab',
    rows: [
      ['Bank Name', 'The Bank of Punjab'],
      ['Account Title', 'EHD Foundation'],
      ['School', 'New Chak Madad Kh'],
      ['Account Number', 'PK89 BPUN 6010 0576 4730 0011', 'PK89 BPUN 6010 0576 4730 0011'],
      ['Bank Branch', 'Peshawar Road Chouhar Chowk Rawalpindi'],
    ],
  },
  {
    name: 'Allied Bank',
    rows: [
      ['Bank Name', 'Allied Bank Markaz G-9 Islamabad'],
      ['Account Title', 'Education Health / Development'],
      ['Account Number', '0010013652950013', '0010013652950013'],
      ['IBAN Number', 'PK16ABPA 0010013652950013', 'PK16ABPA0010013652950013'],
      ['Swift Code', 'ABPAPKKA'],
      ['Branch Code', '0681'],
    ],
  },
];

const PHOTO = IMG.donation;

const BankIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 4l9 6H3Z" /><path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" /></svg>
);

function DonateInfo() {
  return (
    <section className="dn" aria-labelledby="dn-title">
      <div className="fp-wrap">
        <div className="dn-hd">
          <span className="fp-kicker">Give Hope</span>
          <h2 id="dn-title" className="dn-h">Donate to Make a Difference</h2>
          <svg className="fp-brush" viewBox="0 0 120 14" aria-hidden="true">
            <path d="M3 9 C30 3,70 4,117 6 C80 8,40 11,10 12" fill="none" stroke="#AB4987" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <p className="dn-lead">Providing education, healthcare, and clean water to underserved communities, helping them build healthier and brighter futures.</p>
        </div>

        {/* SPONSORSHIP + IMAGE */}
        <div className="dn-top">
          <div className="dn-card dn-spons">
            <div className="dn-spons-hd"><h3>Sponsorship Opportunity</h3><span>Cost (PKR)</span></div>
            <ul className="dn-list">
              {SPONSORSHIPS.map((s) => (
                <li key={s.label}>
                  <i className="dn-dot"><svg viewBox="0 0 24 24" aria-hidden="true">{s.icon.map((d) => <path key={d} d={d} />)}</svg></i>
                  <em>{s.label}</em>
                  <b className="dn-price">{s.cost}</b>
                </li>
              ))}
            </ul>
            <div className="dn-cta">
              <span><b>Want to sponsor one of these?</b>Share your details and our team will contact you.</span>
              <a href="#form" className="dn-cta-btn">Fill the form <Icon name="arrow" size={16} /></a>
            </div>
          </div>

          <div className="dn-card dn-photo">
            <div className="dn-pw" style={{ '--img': `url("${PHOTO}")` }}>
              <img src={PHOTO} alt="A hand placing a heart into a donation box" loading="lazy" />
            </div>
            <div className="dn-cap">
              <small>Your gift in action</small>
              <strong>Every contribution brings dignity and opportunity to a family in need.</strong>
            </div>
          </div>
        </div>

        {/* BANK DETAILS */}
        <div className="dn-bank">
          {BANKS.map((b) => (
            <div className="dn-card dn-bcard" key={b.name}>
              <div className="dn-bhd">
                <span className="dn-dot dn-dot-lg"><BankIcon /></span>
                <div><small>Bank Details</small><h3>{b.name}</h3></div>
              </div>
              <dl>
                {b.rows.map(([k, v, copy]) => (
                  <div className="dn-row" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                    {copy ? <CopyButton className="dn-cp" value={copy} label={`${b.name} ${k}`} size={12} text /> : <span />}
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- form ---------- */
const INITIAL = { name: '', phone: '', email: '', occupation: '', paymentMethod: '' };
const RULES = {
  name: [required('Please enter your name.')],
  phone: [required('Please enter your contact number.'), [isPhone, 'Please enter a valid phone number.']],
  email: [required('Please enter your email.'), [isEmail, 'Please enter a valid email address.']],
  occupation: [required('Please enter your occupation.')],
  paymentMethod: [required('Please choose a payment method.')],
};

const METHODS = [
  { value: 'Pay Online', icon: 'card' },
  { value: 'Cash', icon: 'wallet' },
  { value: 'Pay Through Cheque', icon: 'cheque' },
];

const STEPS = [
  { icon: 'user', title: '1. Share your details', text: 'Tell us who you are and how you would like to give.' },
  { icon: 'phone', title: '2. We get in touch', text: 'Our team contacts you to confirm your donation or sponsorship.' },
  { icon: 'heart', title: '3. Your gift reaches families', text: 'Support goes to education, health and development work.' },
];

export default function Donation() {
  usePageTitle('Donation');
  const { values, errors, status, result, onChange, handleSubmit, reset } = useForm(INITIAL, RULES);

  return (
    <FormPage
      eyebrow="Make a Difference"
      title="Donate Today"
      intro="Your kindness brings education, healthcare and clean water to poor and deserving families across Pakistan."
      heroImage={IMG.donationHero}
      heroPos="center 45%"
      crumb="Donation"
      before={<DonateInfo />}
      aside={(
        <>
          <AsideIntro kicker="Prefer we contact you?" title="Pledge your donation">
            Fill in the form and our team will help you complete your donation or sponsorship.
          </AsideIntro>
          <Points items={STEPS} />
          <ul className="fp-trust">
            <li><Icon name="shield" size={16} />Registered Trust</li>
            <li><Icon name="star" size={16} />Serving since 2002</li>
            <li><Icon name="building" size={16} />41 operational units</li>
          </ul>
          <HelpCard />
        </>
      )}
    >
      <FormCard icon="heart" title="Donation Form" sub="Tell us how you would like to give and our team will contact you. All fields are required.">
        {status === 'success' ? (
          <FormSuccess title="JazakAllah for your support!" reference={result?.code} onReset={reset}>
            We have received your details. Our team will contact you to complete your donation.
          </FormSuccess>
        ) : (
          <form noValidate onSubmit={handleSubmit((v) => submitForm('donation', v))}>
            <TextField label="Your Name" name="name" icon="user" placeholder="Enter your name" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" />
            <div className="fp-grid2">
              <TextField label="Phone Number" name="phone" icon="phone" type="tel" placeholder="Enter your contact number" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" inputMode="tel" />
              <TextField label="Email" name="email" icon="mail" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" />
            </div>
            <TextField label="Your Occupation" name="occupation" icon="briefcase" placeholder="What is your occupation?" value={values.occupation} onChange={onChange} error={errors.occupation} autoComplete="organization-title" />
            <OptionGroup label="Payment Method" name="paymentMethod" options={METHODS} value={values.paymentMethod} onChange={onChange} error={errors.paymentMethod} />
            <FormError status={status} />
            <SubmitButton status={status}>Submit Donation Details</SubmitButton>
          </form>
        )}
      </FormCard>
    </FormPage>
  );
}
