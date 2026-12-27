import { useState } from 'react'

const formId = import.meta.env.VITE_FORMSPREE_ID
const email = 'Barrigasandfriends@gmail.com'
const categories = [
  ['Private catering', 'Evento privado'], ['Birthday', 'Cumpleaños'],
  ['Wedding', 'Boda'], ['Corporate event', 'Evento empresarial'],
  ['Graduation', 'Graduación'], ['Other', 'Otro'],
]

export default function Inquiry({ t }) {
  const [status, setStatus] = useState('')
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Chicago' })

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (!formId) {
      const labels = t({}, {
        Language: 'Idioma', name: 'Nombre', email: 'Correo', phone: 'Teléfono',
        Event: 'Evento', Date: 'Fecha', Guests: 'Invitados', Location: 'Lugar',
        Budget: 'Presupuesto', Notes: 'Notas',
      })
      data.set('Event', form.elements.Event.selectedOptions[0].text)
      const body = Array.from(data, ([key, value]) => (labels[key] || key) + ': ' + value).join('\n')
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(t('Catering inquiry', 'Consulta de reserva')) + '&body=' + encodeURIComponent(body)
      setStatus('draft')
      return
    }
    setStatus('sending')
    try {
      const result = await fetch('https://formspree.io/f/' + formId, {
        method: 'POST', body: data, headers: { Accept: 'application/json' },
      })
      if (!result.ok) throw new Error('Submission failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return <div>
    <div className="eyebrow"><span />{t('Catering', 'Servicio de tacos')}</div>
    <h2>{t('Booking inquiry', 'Consulta de reserva')}</h2>
    <p>{t('Tell us about your event. We’ll follow up with availability and pricing before confirming your date.',
      'Cuéntanos sobre tu evento. Te contactaremos con disponibilidad y precios antes de confirmar la fecha.')}</p>
    <form onSubmit={submit} onChange={() => { if (status !== 'sending') setStatus('') }}>
      <input type="hidden" name="Language" value={t('English', 'Español')} />
      <fieldset disabled={status === 'sending'}>
        <label>{t('Full name','Nombre completo')}<input name="name" autoComplete="name" required maxLength="80" /></label>
        <label>{t('Email','Correo electrónico')}<input name="email" type="email" autoComplete="email" required maxLength="120" /></label>
        <label>{t('Phone','Teléfono')}<input name="phone" type="tel" autoComplete="tel" required maxLength="30" /></label>
        <label>{t('Event type','Tipo de evento')}<select name="Event" required defaultValue="">
          <option value="" disabled>{t('Choose one','Elige uno')}</option>
          {categories.map(([en, spanish]) => <option key={en} value={en}>{t(en, spanish)}</option>)}
        </select></label>
        <label>{t('Event date','Fecha')}<input name="Date" type="date" min={today} required /></label>
        <label>{t('Guests','Invitados')}<input name="Guests" type="number" min="1" required /></label>
        <label>{t('City or venue','Ciudad o lugar')}<input name="Location" required maxLength="100" /></label>
        <label>{t('Budget (optional)','Presupuesto (opcional)')}<input name="Budget" maxLength="50" /></label>
        <label className="wide">{t('Requests or dietary needs (optional)','Peticiones o restricciones alimentarias (opcional)')}
          <textarea name="Notes" rows="2" maxLength="500" /></label>
        <button className="btn wide" type="submit">{status === 'sending' ? t('Sending…','Enviando…') : formId
          ? t('Send inquiry','Enviar consulta') : t('Open email draft ↗','Abrir borrador de correo ↗')}</button>
      </fieldset>
      <div role="status">
        {!formId && t('Send the draft in your email app to complete your inquiry.','Envía el borrador desde tu correo para completar la consulta.')}
        {status === 'sent' && t('Inquiry sent! Your date is pending confirmation.','¡Consulta enviada! Tu fecha queda pendiente de confirmación.')}
        {status === 'error' && t('Unable to send. Please retry or email us.','No se pudo enviar. Inténtalo de nuevo o escríbenos.')}
        {(!formId || status === 'error') && <> <a href={'mailto:' + email}>{email}</a></>}
      </div>
    </form>
  </div>
}
