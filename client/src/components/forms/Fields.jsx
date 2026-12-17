import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';

function ErrorText({ id, children }) {
  if (!children) return null;
  return <p className="fp-err" id={id}><Icon name="alert" size={14} />{children}</p>;
}

export function TextField({ label, name, icon, type = 'text', placeholder, value, onChange, error, autoComplete, inputMode }) {
  const id = `f-${name}`;
  return (
    <div className={`fp-field${error ? ' has-err' : ''}`}>
      <label className="fp-label" htmlFor={id}>{label} <i aria-hidden="true">*</i></label>
      <div className="fp-input">
        {icon && <Icon name={icon} size={18} />}
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
        />
      </div>
      <ErrorText id={`${id}-err`}>{error}</ErrorText>
    </div>
  );
}

// Radio buttons shown as selectable tiles. options: [{ value, icon }]
export function OptionGroup({ label, name, options, value, onChange, error }) {
  const id = `f-${name}`;
  return (
    <fieldset className={`fp-field${error ? ' has-err' : ''}`} aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="fp-label">{label} <i aria-hidden="true">*</i></legend>
      <div className="fp-opts">
        {options.map((o) => (
          <label key={o.value} className="fp-opt">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={onChange} />
            <span className="fp-opt-box">
              <span className="fp-opt-ico"><Icon name={o.icon} size={18} /></span>
              <span className="fp-opt-txt">{o.value}</span>
              <span className="fp-opt-dot" aria-hidden="true" />
            </span>
          </label>
        ))}
      </div>
      <ErrorText id={`${id}-err`}>{error}</ErrorText>
    </fieldset>
  );
}

export function SubmitButton({ status, children }) {
  const busy = status === 'submitting';
  return (
    <>
      <button type="submit" className="fp-submit" disabled={busy} aria-busy={busy}>
        {busy ? <><span className="fp-spin" aria-hidden="true" />Submitting…</> : <>{children}<Icon name="arrow" size={18} /></>}
      </button>
      <p className="fp-note"><Icon name="lock" size={14} />Your details are kept private and only used to contact you.</p>
    </>
  );
}

export function FormError({ status }) {
  if (status !== 'error') return null;
  return (
    <p className="fp-alert" role="alert">
      <Icon name="alert" size={18} />
      Something went wrong while sending the form. Please try again, or call us on +92-3459333318.
    </p>
  );
}

export function FormSuccess({ title, children, reference, onReset }) {
  return (
    <div className="fp-success" role="status">
      <span className="fp-success-ico"><Icon name="check" size={34} /></span>
      <h2>{title}</h2>
      <p>{children}</p>
      {reference && (
        <p className="fp-ref">Your reference ID: <strong>{reference}</strong></p>
      )}
      <div className="fp-success-acts">
        <button type="button" className="fp-ghost" onClick={onReset}>Submit another response</button>
        <Link to="/" className="fp-textlink">Back to home</Link>
      </div>
    </div>
  );
}
