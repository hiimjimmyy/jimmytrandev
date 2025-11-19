import { useState } from 'react'
import type { FormEvent } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

interface ContactFormProps {
  endpoint: string
}

const initialForm = {
  name: '',
  email: '',
  company: '',
  message: '',
}

export function ContactForm({ endpoint }: ContactFormProps) {
  const [formData, setFormData] = useState(initialForm)
  const [status, setStatus] = useState<Status>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const instructionsId = 'contact-instructions'
  const messageHelpId = 'contact-message-help'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!endpoint) {
      setStatus('error')
      setStatusMessage('Lorem endpoint non est. Configura VITE_CONTACT_ENDPOINT.')
      return
    }

    try {
      setStatus('loading')
      setStatusMessage('Mittendo tuam notitiam...')

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => null)
        throw new Error(errorPayload?.error ?? 'Unexpected error')
      }

      setStatus('success')
      setStatusMessage('Lorem ipsum dolor sit amet, responsum brevi.')
      setFormData(initialForm)
    } catch (error) {
      setStatus('error')
      setStatusMessage(error instanceof Error ? error.message : 'Ipsum non potuit mitti.')
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-describedby={instructionsId}
      aria-busy={status === 'loading'}
      noValidate
    >
      <p id={instructionsId} className="sr-only">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Email et nuntius sunt requisiti.
      </p>
      <div className="form-grid">
        <label>
          Name
          <input
            required
            aria-required="true"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            placeholder="Lorem Ipsum"
          />
        </label>
        <label>
          Email
          <input
            required
            aria-required="true"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            placeholder="ipsum@dolor.dev"
          />
        </label>
        <label>
          Company (optional)
          <input
            name="company"
            autoComplete="organization"
            value={formData.company}
            onChange={(event) => setFormData({ ...formData, company: event.target.value })}
            placeholder="Dolor Studio"
          />
        </label>
      </div>

      <label className="message-input">
        Message
        <textarea
          required
          aria-required="true"
          name="message"
          rows={6}
          value={formData.message}
          onChange={(event) => setFormData({ ...formData, message: event.target.value })}
          placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          aria-describedby={messageHelpId}
        />
      </label>
      <p id={messageHelpId} className="sr-only">
        Pellentesque habitant morbi tristique senectus et netus.
      </p>

      <button type="submit" className="btn primary" disabled={status === 'loading'}>
        {status === 'loading' ? 'Mittendo...' : 'Mitte lorem'}
      </button>

      {status !== 'idle' && (
        <p className={`form-status ${status}`} role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}
    </form>
  )
}
