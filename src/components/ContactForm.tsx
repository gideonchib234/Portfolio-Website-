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
      const resp = await fetch('/api/contact', {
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
    <form onSubmit={handleSubmit} className="max-w-xl" aria-live="polite">
      <div className="grid gap-3">
        <label className="flex flex-col">
          <span className="text-sm font-medium">Name</span>
          <input
            className="mt-1 px-3 py-2 border rounded-md"
            value={form.name}
            onChange={e=> setForm({...form, name: e.target.value})}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <span id="name-error" className="text-sm text-red-600">{errors.name}</span>}
        </label>

        <label className="flex flex-col">
          <span className="text-sm font-medium">Email</span>
          <input
            className="mt-1 px-3 py-2 border rounded-md"
            value={form.email}
            onChange={e=> setForm({...form, email: e.target.value})}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <span id="email-error" className="text-sm text-red-600">{errors.email}</span>}
        </label>

        <label className="flex flex-col">
          <span className="text-sm font-medium">Message</span>
          <textarea
            className="mt-1 px-3 py-2 border rounded-md min-h-[120px]"
            value={form.message}
            onChange={e=> setForm({...form, message: e.target.value})}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <span id="message-error" className="text-sm text-red-600">{errors.message}</span>}
        </label>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={submitting} className="px-4 py-2 bg-accent text-white rounded-md">
            {submitting ? 'Sending…' : 'Send Message'}
          </button>
          <button type="button" className="px-3 py-2 border rounded-md" onClick={()=> setForm(initial)}>Reset</button>
        </div>

        {success && <div className="text-sm text-green-600">{success}</div>}
      </div>
    </form>
  )
}
