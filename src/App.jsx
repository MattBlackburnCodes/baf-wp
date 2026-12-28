import { useEffect, useRef, useState } from 'react'
import logo from './assets/logo.png'
import Inquiry from './Inquiry'

const reviews = 'https://share.google/DmvQVakeBM8qEoM6h'
const links = {
  Instagram: 'https://www.instagram.com/barrigasandfriends',
  Facebook: 'https://www.facebook.com/profile.php?id=61571819278008',
}
const video = import.meta.env.VITE_COOKING_VIDEO
const reel = 'https://www.facebook.com/reel/1459728249455822/'
const embed = 'https://www.facebook.com/plugins/video.php?height=476&href=' +
  encodeURIComponent(reel) + '&show_text=false&width=267&t=0'
const testimonials = [
  {
    author: 'Sydney Dawkins',
    rating: 5,
    quote: 'They had the perfect setup and they were quick to get food out to our guests.',
    url: 'https://share.google/ZDcGLtRIsGULQ9eBC',
  },
  {
    author: 'Tiffany Hernandez',
    rating: 5,
    quote: 'The smell, the sauces, the fresh toppings, everything is top tier and like no other',
    url: 'https://share.google/i6G4gzYWWCLDJNqtf',
  },
  {
    author: 'Carmen De La Torre',
    rating: 5,
    quote: 'The cook was very friendly but most importantly the tacos were absolutely delicious!',
    url: 'https://share.google/ztkdmEbq9EWoYt8wE',
  },
]

function StarRating({ rating, t }) {
  return <svg width="116" height="20" viewBox="0 0 116 20" role="img"
    aria-label={t(`${rating} out of 5 stars`, `${rating} de 5 estrellas`)}
    stroke="var(--orange)" strokeLinejoin="round">
    {[1, 2, 3, 4, 5].map(star => (
      <path key={star} transform={`translate(${(star - 1) * 24} 0)`}
        fill={star <= rating ? 'var(--orange)' : 'none'}
        d="M10 1 12.8 6.8 19 7.7 14.5 12.1 15.6 18.4 10 15.4 4.4 18.4 5.5 12.1 1 7.7 7.2 6.8Z" />
    ))}
  </svg>
}

function Reviews({ t }) {
  return <section id="reviews">
    <h2>{t('Google reviews', 'Reseñas en Google')}</h2>
    <div className="testimonials">
      {testimonials.map(({ author, rating, quote, url }) => (
        <figure key={url}>
          <StarRating rating={rating} t={t} />
          <blockquote lang="en" cite={url}>“{quote}”</blockquote>
          <figcaption>
            <a href={url}>{author} <span aria-hidden="true">↗</span></a>
          </figcaption>
        </figure>
      ))}
    </div>
    <a className="btn" href={reviews}>{t('Read or leave a review', 'Leer o escribir una reseña')} ↗</a>
  </section>
}

function Logo() {
  // Use brightness as inverse alpha to preserve the supplied mark on any background.
  return <svg className="logo" viewBox="122 205 552 392" role="img" aria-label="Barriga’s & Friends">
    <filter id="ink" colorInterpolationFilters="sRGB">
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 0 0 0 1"/>
    </filter>
    <image href={logo} width="796" height="796" filter="url(#ink)" />
  </svg>
}

const photos = [
  ['tacos-roja', 'Street tacos with red salsa, onions and cilantro', 'Tacos con salsa roja, cebolla y cilantro'],
  ['grill-smile', 'Daniel smiling at the grill', 'Daniel sonriendo en la parrilla'],
  ['linktree-5', 'The Barriga’s & Friends catering crew', 'El equipo de Barriga’s & Friends'],
]

function ReelButton({ t }) {
  const dialog = useRef(null)
  const [open, setOpen] = useState(false)
  const title = t('Cooking with Barriga’s & Friends', 'Cocinando con Barriga’s & Friends')
  return <>
    <button type="button" className="reel-cover"
      aria-haspopup="dialog" onClick={() => {
        setOpen(true)
        dialog.current.showModal()
      }}>
      <img loading="lazy" src="/images/grill-station.jpg" alt="" />
      <span><i aria-hidden="true">▶</i> {t('Watch video', 'Ver video')}</span>
    </button>
    <dialog className="reel" ref={dialog} aria-label={title} onClose={() => setOpen(false)}>
      <div>
        <a href={reel} target="_blank" rel="noopener noreferrer">{t('Open on Facebook', 'Abrir en Facebook')} ↗</a>
        <button type="button" aria-label={t('Close video', 'Cerrar video')} onClick={() => dialog.current.close()}>×</button>
      </div>
      {open && <iframe title={title} src={embed} allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen />}
    </dialog>
  </>
}

function Hero({ t }) {
  const [index, setIndex] = useState(0)
  const [id, alt, altEs] = photos[index]
  return <section className="hero">
    <img className={'backdrop ' + id} src={'/images/' + id + '.jpg'} alt={t(alt, altEs)} fetchPriority="high" />
    <div className="copy">
      <div className="eyebrow"><span />{t('Mobile taco catering', 'Taquizas a domicilio')}</div>
      <h1>{t('Street tacos.', 'Tacos callejeros.')}<br /><em>{t('Your party.', 'En tu fiesta.')}</em></h1>
      <p>{t('We bring the grill, the salsas, and the crew. Fresh Mexican street tacos, cooked on-site for your guests.', 'Llevamos la parrilla, las salsas y el equipo. Preparamos tacos mexicanos al momento para tus invitados.')}</p>
      <div className="actions">
        <a className="btn" href="#booking">{t('Booking inquiry', 'Consultar fecha')} <span>↗</span></a>
        <a className="menu-link" href="#menu">{t('View menu', 'Ver menú')} ↓</a>
      </div>
    </div>
    <div className="controls">
      <span aria-live="polite">0{index + 1} / 03</span>
      {[-1, 1].map(step => <button key={step} aria-label={step === 1 ? t('Next photo', 'Foto siguiente') : t('Previous photo', 'Foto anterior')}
        onClick={() => setIndex((index + step + photos.length) % photos.length)}>
        {step === 1 ? '→' : '←'}
      </button>)}
    </div>
  </section>
}

function Star() {
  return <svg className="star" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 0v20M0 10h20M3 3l14 14M3 17 17 3" stroke="currentColor" strokeWidth="2.5" />
  </svg>
}

function App() {
  const [es, setEs] = useState(() => {
    try { return localStorage.getItem('baf-language') === 'es' }
    catch { return false }
  })
  const t = (en, spanish) => es ? spanish : en
  useEffect(() => {
    const language = es ? 'es' : 'en'
    document.documentElement.lang = language
    try { localStorage.setItem('baf-language', language) }
    catch { /* Switching languages still works without storage. */ }
  }, [es])
  return <>
    <header id="top">
      <a href="#top"><Logo /></a>
      <nav><a href="#booking">{t('Catering', 'Taquizas')}</a><a href="#menu">{t('Menu', 'Menú')}</a><a href="#reviews">{t('Reviews', 'Reseñas')}</a><a href="#contact">{t('Contact', 'Contacto')}</a></nav>
      <div className="language">
        <button type="button" lang={t('es','en')} onClick={() => setEs(!es)}>
          {t('Español', 'English')}
        </button>
        <a className="btn dark" href="#booking">{t('Booking inquiry', 'Consultar fecha')} <span>↗</span></a>
      </div>
    </header>
    <main>
      <Hero t={t} />
      <div className="strip" aria-hidden="true">
        {t(['Private parties', 'Birthdays', 'Weddings', 'Corporate events', 'Graduations'],
          ['Fiestas privadas', 'Cumpleaños', 'Bodas', 'Eventos empresariales', 'Graduaciones']).map(item =>
          <div key={item}><Star />{item}</div>)}
        <Star />
      </div>
      <section className="split" id="booking">
        <div className="grill">
          {video ? <video controls muted playsInline preload="metadata" poster="/images/linktree-4.jpg" src={video} aria-label={t('Cooking with Barriga’s & Friends', 'Cocinando con Barriga’s & Friends')} />
            : <ReelButton t={t} />}
        </div>
        <Inquiry t={t} />
      </section>
      <section className="split" id="menu">
        <div>
          <div className="eyebrow"><span />{t('From the grill', 'De la parrilla')}</div>
          <h2>{t('Taco menu', 'Menú de tacos')}</h2>
          <h3>{t('Meats', 'Carnes')}</h3><p>Al pastor · Bistec · Tripa · Chorizo · Campechano</p>
          <h3>{t('Extras', 'Complementos')}</h3><p>{t('Lime wedge · Potato · Onion · Cilantro', 'Limón · Papa · Cebolla · Cilantro')}</p>
          <h3>{t('Salsa', 'Salsas')}</h3><p>{t('Red · Green · Pico de gallo', 'Roja · Verde · Pico de gallo')}</p>
          <a className="btn" href={t('/menu.html', '/menu.html?lang=es')} target="_blank" rel="noreferrer">{t('Open original menu', 'Ver menú completo')} ↗</a>
        </div>
        <img loading="lazy" src="/images/tacos-verde.jpg" alt={t('Tacos with green salsa, grilled onions and a roasted jalapeño', 'Tacos con salsa verde, cebolla asada y un jalapeño toreado')} />
      </section>
      <Reviews t={t} />
    </main>
    <footer id="contact">
      <div><h3>Barriga’s & Friends</h3>
        <a href="tel:+15129207835">(512) 920-7835</a>
        <a href="mailto:Barrigasandfriends@gmail.com">Barrigasandfriends@gmail.com</a></div>
      <div><h3>{t('Payments', 'Pagos')}</h3>
        <a href="https://venmo.com/u/Barrigas_andfriends">{t('Pay with Venmo', 'Pagar con Venmo')} ↗</a>
        <a href="https://cash.app/$Barrigasandfriends">{t('Pay with Cash App', 'Pagar con Cash App')} ↗</a></div>
      <div><h3>{t('Follow us', 'Síguenos')}</h3>
        {Object.entries(links).map(([name, href]) => <a key={name} href={href}>{name} ↗</a>)}</div>
      <a href="#top">{t('Back to top', 'Volver arriba')} ↑</a>
      <small className="site-credit">
        {t('Website by', 'Sitio web por')}{' '}
        <a href="https://blackburn.works" target="_blank" rel="noopener noreferrer nofollow">
          Blackburn Works <span aria-hidden="true">↗</span>
        </a>
      </small>
    </footer>
  </>
}

export default App
