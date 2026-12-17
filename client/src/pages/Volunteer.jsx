import FormPage, { AsideIntro, FormCard, HelpCard, Points } from '../components/forms/FormPage.jsx';
import { TextField, OptionGroup, SubmitButton, FormError, FormSuccess } from '../components/forms/Fields.jsx';
import { useForm } from '../hooks/useForm.js';
import { usePageTitle } from '../hooks/usePageTitle.js';
import { submitForm } from '../services/api.js';
import { isEmail, isPhone, required } from '../utils/validators.js';
import { IMG } from '../data/site.js';

const INITIAL = { name: '', email: '', phone: '', education: '' };
const RULES = {
  name: [required('Please enter your name.')],
  email: [required('Please enter your email.'), [isEmail, 'Please enter a valid email address.']],
  phone: [required('Please enter your phone number.'), [isPhone, 'Please enter a valid phone number.']],
  education: [required('Please select your education.')],
};

const POINTS = [
  { icon: 'heart', title: 'Make a real impact', text: 'Help deliver education, healthcare and clean water to families who need it most.' },
  { icon: 'star', title: 'Grow your skills', text: 'Gain hands-on experience in community work, events and field programmes.' },
  { icon: 'users', title: 'Join a caring community', text: 'Work alongside a team that has served communities across Pakistan since 2002.' },
];

export default function Volunteer() {
  usePageTitle('Volunteer Registration');
  const { values, errors, status, result, onChange, handleSubmit, reset } = useForm(INITIAL, RULES);

  return (
    <FormPage
      eyebrow="Get Involved"
      title="Become a Volunteer"
      intro="Give your time and skills to bring hope and opportunity to poor and deserving communities."
      heroImage={IMG.volunteer}
      heroPos="center 40%"
      crumb="Volunteer"
      aside={(
        <>
          <AsideIntro kicker="Why Volunteer" title="Lend a hand, change a life">
            Our volunteers are the heart of EHD Foundation. Register below and our team will get in touch about upcoming opportunities.
          </AsideIntro>
          <Points items={POINTS} />
          <HelpCard />
        </>
      )}
    >
      <FormCard icon="hands" title="Volunteer Registration Form" sub="It only takes a minute. All fields are required.">
        {status === 'success' ? (
          <FormSuccess title="Thank you for volunteering!" reference={result?.code} onReset={reset}>
            We have received your registration. Our team will contact you soon.
          </FormSuccess>
        ) : (
          <form noValidate onSubmit={handleSubmit((v) => submitForm('volunteer', v))}>
            <TextField label="Full Name" name="name" icon="user" placeholder="Enter your name" value={values.name} onChange={onChange} error={errors.name} autoComplete="name" />
            <div className="fp-grid2">
              <TextField label="Email" name="email" icon="mail" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} autoComplete="email" />
              <TextField label="Phone Number" name="phone" icon="phone" type="tel" placeholder="03XX XXXXXXX" value={values.phone} onChange={onChange} error={errors.phone} autoComplete="tel" inputMode="tel" />
            </div>
            <OptionGroup
              label="Education"
              name="education"
              options={[{ value: 'Graduate', icon: 'cap' }, { value: 'Undergraduate', icon: 'book' }]}
              value={values.education}
              onChange={onChange}
              error={errors.education}
            />
            <FormError status={status} />
            <SubmitButton status={status}>Register as Volunteer</SubmitButton>
          </form>
        )}
      </FormCard>
    </FormPage>
  );
}
