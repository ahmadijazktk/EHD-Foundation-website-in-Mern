import FormPage, { AsideIntro, FormCard, HelpCard, Points } from '../components/forms/FormPage.jsx';
import { TextField, SubmitButton, FormError, FormSuccess } from '../components/forms/Fields.jsx';
import { useForm } from '../hooks/useForm.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { submitForm } from '../services/api.js';
import { isEmail, isPhone, required } from '../utils/validators.js';
import { IMG } from '../data/site.js';
import { COLLAB_LOGOS as LOGOS } from '../data/pages.js';

const INITIAL = { organization: '', email: '', phone: '' };
const RULES = {
  organization: [required('Please enter your organization name.')],
  email: [required('Please enter your email.'), [isEmail, 'Please enter a valid email address.']],
  phone: [required('Please enter your contact number.'), [isPhone, 'Please enter a valid phone number.']],
};

const POINTS = [
  { icon: 'target', title: 'Support a project', text: 'Fund or co-run education, health, clean water or relief work.' },
  { icon: 'megaphone', title: 'Run a joint campaign', text: 'Team up for drives such as Ramadan iftar, Qurbani or winter relief.' },
  { icon: 'handshake', title: 'Long-term partnership', text: 'Build a lasting CSR or institutional partnership with a registered trust.' },
];


export default function Collaboration() {
  usePageTitle('Collaboration');
  const { values, errors, status, result, onChange, handleSubmit, reset } = useForm(INITIAL, RULES);

  return (
    <FormPage
      eyebrow="Get Involved"
      title="Collaborate With Us"
      intro="Partner with EHD Foundation to reach more communities and create lasting change together."
      heroImage={IMG.collaboration}
      heroPos="center 55%"
      crumb="Collaboration"
      aside={(
        <>
          <AsideIntro kicker="Partner With Us" title="Stronger together">
            For collaboration, please fill out the form. Tell us about your organization and our team will get back to you.
          </AsideIntro>
          <Points items={POINTS} />
          <div className="fp-trusted">
            <span>Trusted by organizations like</span>
            <div className="fp-logos">
              {LOGOS.map((f) => <div key={f}><img src={f} alt="" loading="lazy" /></div>)}
            </div>
          </div>
          <HelpCard />
        </>
      )}
    >
      <FormCard icon="handshake" title="Collaboration Request" sub="Share your details and we will be in touch. All fields are required.">
        {status === 'success' ? (
          <FormSuccess title="Thank you for reaching out!" reference={result?.code} onReset={reset}>
            We have received your collaboration request and will get back to you soon.
          </FormSuccess>
        ) : (
          <form noValidate onSubmit={handleSubmit((v) => submitForm('collaboration', v))}>
            <TextField label="Organization Name" name="organization" icon="building" placeholder="Enter your organization name" value={values.organization} onChange={onChange} error={errors.organization} autoComplete="organization" />
            <div className="fp-grid2">
              <TextField label="Email" name="email" icon="mail" type="email" placeholder="you@organization.com" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" />
              <TextField label="Phone Number" name="phone" icon="phone" type="tel" placeholder="Enter your contact number" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" inputMode="tel" />
            </div>
            <FormError status={status} />
            <SubmitButton status={status}>Send Request</SubmitButton>
          </form>
        )}
      </FormCard>
    </FormPage>
  );
}
