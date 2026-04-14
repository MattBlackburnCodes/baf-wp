import './theme.css'

const highlights = [
  'Traditional Mexican street food',
  'Mobile taco catering for events',
  'Bilingual booking support',
]

const specialties = [
  {
    title: 'Street Taco Service',
    description:
      'Fresh tortillas, grilled meats, bright salsa, onion, cilantro, and the kind of flavor that feels straight off the plancha.',
  },
  {
    title: 'On-Site Catering',
    description:
      'A mobile setup that brings the kitchen to your party, pop-up, family gathering, or private celebration.',
  },
  {
    title: 'Built For Community',
    description:
      "Barriga's & Friends carries the spirit of a neighborhood taquiza with a polished event-ready presentation.",
  },
]

const serviceLinks = [
  /*
  Calendar link doesn't work, but leaving here for future reference if they want to add it back in.
  {
    label: 'Book The Calendar',
    href: 'https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0JrPGBWa7vAlCQ4LJ--9Zt3M4D2vwMNyjHtJPuuPi0ZHJTIH9I1_Hhl1Z2nR5G7BVDQ46zYQJQ',
  },*/
  {
    label: 'Follow On Instagram',
    href: 'https://www.instagram.com/barrigasandfriends',
  },
  {
    label: 'Visit Facebook',
    href: 'https://www.facebook.com/barrigasandfriends',
  },
]

const paymentLinks = [
  /*
  Venmo link doesn't work, but leaving here for future reference if they want to add it back in.
  {
    label: 'Pay With Venmo',
    href: 'https://venmo.com/u/DanielCorona-Barriga',
  },*/
  {
    label: 'Pay With Cash App',
    href: 'https://cash.app/$DanielCorona4',
  },
  {
    label: 'Find On Google',
    href: 'https://www.google.com/search?q=Barriga%27s+%26+Friends',
  },
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Barriga&apos;s & Friends</p>
          <h1>Traditional taco catering with street-side soul.</h1>
          <p className="lead">
            A mobile taco experience rooted in Mexican street food, built for
            parties, private events, and gatherings that deserve something
            memorable.
          </p>

          <div className="hero-actions">
            {serviceLinks.map((link) => (
              <a
                key={link.label}
                className="button-link"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>

          <ul className="highlights" aria-label="Barriga's and Friends highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <article className="feature-card feature-card-primary">
            <p className="card-label">Signature Look</p>
            <h2>Tacos layered with salsa, onion, cilantro, and color.</h2>
            <img
              src="/images/barrigas-feature-1.jpg"
              alt="Street tacos topped with onions, cilantro, and salsa"
            />
          </article>
          <article className="feature-card feature-card-secondary">
            <p className="card-label">On The Grill</p>
            <h2>Live-fire prep that brings the stand to the celebration.</h2>
            <img
              src="/images/barrigas-feature-2.jpg"
              alt="Barriga's and Friends preparing tacos with onions, peppers, and potatoes on a grill"
            />
          </article>
        </div>
      </section>

      <section className="story-grid">
        <article className="story-card intro-card">
          <p className="section-kicker">About</p>
          <h2>Barriga’s & Friends</h2>
          <p>
            Barriga’s & Friends is a mobile taco catering experience inspired by the tradition of the taquiza—bringing authentic Mexican street food to parties, private events, and gatherings.
          </p>
          <p>
            With fresh ingredients, live-fire preparation, and a polished setup, the experience blends street-side flavor with event-ready presentation. Built on community and culture, it’s food made to be shared.
          </p>
        </article>

        <article className="story-card quote-card">
          <p className="section-kicker">What They Do</p>
          <p className="quote">
            "A mobile catering experience delivering authentic Mexican street food with a refined, event-ready approach."
          </p>
        </article>
      </section>

      <section className="specialties-section">
        <div className="section-heading">
          <p className="section-kicker">Specialties</p>
          <h2>Designed for events, centered on flavor.</h2>
        </div>

        <div className="specialty-grid">
          {specialties.map((item) => (
            <article key={item.title} className="specialty-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-banner">
        <div className="gallery-copy">
          <p className="section-kicker">For Parties And Pop-Ups</p>
          <h2>Restaurant energy, mobile freedom.</h2>
          <p>
            From backyard parties to private events and pop-ups, Barriga’s & Friends brings fresh, made-to-order tacos directly to you. With live-fire cooking, bilingual support, and a seamless setup, every event feels effortless, welcoming, and full of flavor.
          </p>
        </div>

        <div className="payment-panel">
          <p className="payment-heading">Quick Links</p>
          {paymentLinks.map((link) => (
            <a
              key={link.label}
              className="text-link"
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>Powered by Blackburn Works LLC</p>
      </footer>
    </main>
  )
}

export default App
