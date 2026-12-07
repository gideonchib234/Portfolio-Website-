import React from 'react'

type FormState = {
  name: string
  email: string
  message: string
}

const initial: FormState = { name: '', email: '', message: '' }

export default function ContactForm(){
  const [form, setForm] = React.useState<FormState>(initial)
  const [errors, setErrors] = React.useState<Partial<FormState>>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [success, setSuccess] = React.useState<string | null>(null)

  function validate(values: FormState){
    const e: Partial<FormState> = {}
    if(!values.name.trim()) e.name = 'Name is required'
    if(!values.email.trim()) e.email = 'Email is required'
    else if(!/^\S+@\S+\.\S+$/.test(values.email)) e.email = 'Enter a valid email'
    if(!values.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if(Object.keys(v).length) return
    setSubmitting(true)
    setSuccess(null)
    try{
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '') ?? ''
      const resp = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!resp.ok) throw new Error('Failed')
      setSuccess('Message sent — thank you!')
      setForm(initial)
    }catch(err){
      setSuccess('Failed to send message. Please email gideonchib234@gmail.com')
    }finally{
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" aria-live="polite">
      <div className="form-fields">
        <label>
          <span>Name</span>
          <input
            className="form-input"
            type="text"
            value={form.name}
            onChange={e=> setForm({...form, name: e.target.value})}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span id="name-error" className="text-sm text-red-600">{errors.name}</span>}
        </label>

        <label>
          <span>Email</span>
          <input
            className="form-input"
            type="email"
            value={form.email}
            onChange={e=> setForm({...form, email: e.target.value})}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span id="email-error" className="text-sm text-red-600">{errors.email}</span>}
        </label>

        <label>
          <span>Message</span>
          <textarea
            className="form-input form-textarea"
            value={form.message}
            onChange={e=> setForm({...form, message: e.target.value})}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <span id="message-error" className="text-sm text-red-600">{errors.message}</span>}
        </label>

        <div className="form-actions">
          <button type="submit" disabled={submitting} className="button button-primary">
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
        </div>

        {success && <div className="form-feedback" role="status">{success}</div>}
      </div>
    </form>
  )
}
