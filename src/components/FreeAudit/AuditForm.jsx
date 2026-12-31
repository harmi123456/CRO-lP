import { useState } from 'react'
import CtaButton from '../shared/CtaButton.jsx'
import { fields } from './content.jsx'

// Set VITE_AUDIT_FORM_ENDPOINT to the URL that should receive submissions as JSON.
const ENDPOINT = import.meta.env.VITE_AUDIT_FORM_ENDPOINT

const MESSAGES = {
  sent: 'Thank you! We’ve received your request and will be in touch soon.',
  error: 'Sorry, we couldn’t send your request. Please try again.',
}

function Field({ name, label, icon, multiline, required, index, ...inputProps }) {
  const id = `audit-${name}`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={`audit-field audit-field--${name}`} style={{ '--order': index }}>
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="audit-field__required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <div className="audit-field__control">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {icon}
        </svg>
        <Control id={id} name={name} required={required} {...inputProps} />
      </div>
    </div>
  )
}

export default function AuditForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')

    try {
      if (!ENDPOINT) throw new Error('VITE_AUDIT_FORM_ENDPOINT is not set')
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (!response.ok) throw new Error(`Audit form request failed: ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <form className="audit__form" onSubmit={handleSubmit}>
      {fields.map((field, index) => (
        <Field key={field.name} index={index} {...field} />
      ))}
      <CtaButton className="audit__submit" type="submit" aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Request My Free Audit'}
      </CtaButton>
      <p className={`audit__status audit__status--${status}`} role="status">
        {MESSAGES[status]}
      </p>
    </form>
  )
}
