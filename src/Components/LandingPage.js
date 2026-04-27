// ...existing code...
import React from 'react'
import './LandingPage.css'

const services = [
  { title: 'Consultations', desc: "Médecine générale et spécialistes disponible sur rendez‑vous." },
  { title: 'Urgences 24/7', desc: "Prise en charge rapide par une équipe dédiée." },
  { title: 'Imagerie', desc: "Radiologie, échographie et scanner sur site." },
  { title: 'Laboratoire', desc: "Analyses médicales avec résultats rapides." }
]

const LandingPage = () => {

    return (
        <div className="lp">
            <section
                className="hero-wrapper"
                style={{ backgroundImage: "url('/images/hospital-hero.jpg')" }}
                aria-label="Image de présentation de l'hôpital"
            >
                <div className="hero-overlay" />
                <div className="hero-content">
                    <h1>Hôpital Saint‑Pierre</h1>
                    <p className="tagline">Soins de qualité, disponibles 24h/24.</p>
                    <div className="hero-actions">
                        <button className="btn btn-primary" type="button">Prendre rendez‑vous</button>
                        <button className="btn btn-outline" type="button">Informations urgences</button>
                    </div>
                </div>
            </section>

            <section className="services">
                <h2>Nos services</h2>
                <div className="service-list">
                    {services.map((service, idx) => (
                        <article className="service-card" key={idx}>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </article>
                    ))}
                </div>
            </section>

            <footer className="lp-footer">
                <small>© {new Date().getFullYear()} Hôpital Saint‑Pierre — Tous droits réservés</small>
            </footer>
        </div>
    )
  
}

export default LandingPage
// ...existing code...