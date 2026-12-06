import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRightIcon, HeartIcon, LeafIcon, ShieldIcon, UsersIcon } from "../components/Icons"

const startingYear = 2017

const values = [
  {
    icon: <HeartIcon size={26} />,
    title: "Dignidad",
    text: "Tratamos a cada persona con el respeto y el cuidado que merece, sin excepciones.",
  },
  {
    icon: <ShieldIcon size={26} />,
    title: "Transparencia",
    text: "Rendimos cuentas de cada peso. El 100% de lo donado llega directo a la causa.",
  },
  {
    icon: <LeafIcon size={26} />,
    title: "Recreación",
    text: "Brindamos espacios de aprendizaje, entretenimiento, juego y actividad física.",
  },
  {
    icon: <UsersIcon size={26} />,
    title: "Comunidad",
    text: "Creemos en el poder de las personas organizadas para transformar su entorno.",
  },
]

// Cada entrada de la línea de tiempo tiene su imagen en el carrusel.
// Los archivos de imagen deben estar en la carpeta public/.
const timeline = [
  {
    year: "01/04/2017",
    text: "Nace Raíces de la República como organización social en el Barrio San Carlos.",
    desc: "Nace Raíces de la República en el Barrio San Carlos",
    image: "/inicio_raices.png",
    alt: "Nace Raíces de la República en el Barrio San Carlos",
  },
  {
    year: "10/05/2017",
    text: "Primer asesoramiento jurídico gratuito, sede ONG Barrio San Carlos.",
    desc: "Primeras consultas jurídicas gratuitas en el Barrio San Carlos",
    image: "/Asesoramiento.jpeg",
    alt: "Primeras consultas jurídicas gratuitas en el Barrio San Carlos",
  },
  {
    year: "10/06/2017",
    text: "Primera entrega de leche y programas sociales, Barrio Malvinas.",
    desc: "Llega la primera entrega de leche al Barrio Malvinas",
    image: "/ProgramaSocial.jpeg",
    alt: "Primera entrega de leche y programas sociales, Barrio Malvinas",
  },
  {
    year: "24/08/2017",
    text: "Primera organización de entrega de ropa, sede ONG Barrio San Carlos.",
    desc: "Primera entrega de ropa desde el Barrio San Carlos",
    image: "/EntregaRopa.jpeg",
    alt: "Primera entrega de ropa desde el Barrio San Carlos",
  },
  {
    year: "26/08/2017",
    text: "Primer festejo del día de la niñez, Barrio Malvinas.",
    desc: "Primer Día de la Niñez en el Barrio Malvinas",
    image: "/DiaDeLaNiñez.jpeg",
    alt: "Primer Día de la Niñez en el Barrio Malvinas",
  },
  {
    year: "10/12/2018",
    text: "Inauguración del Comedor Lucas, ubicado en Barrio Malvinas.",
    desc: "Abre sus puertas el Comedor Lucas en el Barrio Malvinas",
    image: "/InauguracionComedor.jpeg",
    alt: "Abre sus puertas el Comedor Lucas en el Barrio Malvinas",
  },
  {
    year: "01/06/2019",
    text: "Primera clase generalizada en el Comedor Lucas, Barrio Malvinas.",
    desc: "Comienzan las clases en el Comedor Lucas",
    image: "/ApoyoEscolar.jpeg",
    alt: "Comienzan las clases en el Comedor Lucas",
  },
]

const faqs = [
  {
    q: "¿Dónde va mi donación?",
    a: "El 100% de cada aporte se destina directamente a comprar alimentos, sostener los comedores y financiar los programas sociales. Publicamos nuestras cuentas cada año.",
  },
  {
    q: "¿Puedo ser voluntario si tengo poco tiempo?",
    a: "Sí. Contamos con turnos flexibles, desde unas horas puntuales hasta compromisos semanales. Cada mano suma.",
  },
  {
    q: "¿Cómo pueden colaborar los individuos?",
    a: "Los individuos pueden donar dinero, ropa y/o alimentos, y presentándose como voluntarios. Cada aporte, grande o pequeño, contribuye a que más personas accedan a una alimentación y formación digna.",
  },
  {
    q: "¿Cómo pueden colaborar las empresas?",
    a: "Las empresas pueden donar excedentes de ropa y/o alimentos, apadrinar un comedor o realizar voluntariado corporativo. Escribinos y diseñamos la colaboración.",
  },
]

export default function About() {
  // Índice de la entrada de la línea de tiempo (y de la imagen) seleccionada
  const [activo, setActivo] = useState(0)

  // Avance automático del carrusel
  const pausadoHasta = useRef(0)
  const encima = useRef(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const intervalo = setInterval(() => {
      if (encima.current || Date.now() < pausadoHasta.current) return
      setActivo((a) => (a + 1) % timeline.length)
    }, 5000)

    return () => clearInterval(intervalo)
  }, [])

  // Cambio manual: pausa el avance automático durante 10 segundos
  function seleccionar(i: number) {
    pausadoHasta.current = Date.now() + 5000
    setActivo(i)
  }

  return (
    <>
      {/* HEADER */}
      <section className="bg-cream-deep">
        <div className="container section">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <p className="eyebrow mb-2">Quiénes somos</p>
              <h1 className="display-5 fw-bold mb-3 text-balance">
                Un grupo de personas que no se resigna ante las injusticias
              </h1>
              <p className="fs-5 text-muted text-pretty">
                Desde {startingYear} trabajamos para garantizarle derechos a quienes viven en situación de vulnerabilidad social.
              </p>
              <p className="fs-5 text-muted text-pretty">
                Voluntarios, familias y aliados, todos compartimos un mismo sueño: <br /> <b>Igualdad de oportunidades, sobre todo para niños y niñas.</b>
              </p>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                <a href="https://www.instagram.com/ong.raices" target="_blank" rel="noopener noreferrer" className="btn btn-primary d-inline-flex align-items-center gap-2"><img src="/instagram-svgrepo-com.svg" alt="" width={20} height={20} style={{ filter: "brightness(0) invert(1)" }} />Instagram</a>
                <a href="https://wa.me/5492216198495?text=¡Hola!%20Me%20pongo%20en%20contacto%20con%20la%20ONG%20Raíces%20de%20la%20Republica%20a%20través%20de%20la%20página%20web" target="_blank" rel="noopener noreferrer" className="btn btn-primary d-inline-flex align-items-center gap-2"><img src="/whatsapp-svgrepo-com.svg" alt="" width={28} style={{marginBottom:"2px", marginRight:"-3px", filter: "brightness(0) invert(1)" }}/>WhatsApp</a>
                <a href="https://maps.app.goo.gl/Ev1pfC4ziYW2RZA7A" target="_blank" rel="noopener noreferrer" className="btn btn-primary d-inline-flex align-items-center gap-2"> <img src="/map-pin-svgrepo-com.svg" alt="" width={20} style={{marginBottom:"2px", filter: "brightness(0) invert(1)" }} />Google Maps</a>
                <a href="mailto:raicesdelarepublica@gmail.com?subject=Contacto%20ONG%3A" className="btn btn-primary d-inline-flex align-items-center gap-2"> <img src="/mail-svgrepo-com.svg" alt="" width={21} style={{marginBottom:"2px", filter: "brightness(0) invert(1)" }} />Correo</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="eyebrow mb-2">Nuestros valores</p>
            <h2 className="fw-bold text-balance">Lo que nos mueve cada día</h2>
          </div>
          <div className="row g-4">
            {values.map((v) => (
              <div className="col-sm-6 col-lg-3" key={v.title}>
                <div className="mqa-card p-4 text-center">
                  <span className="mqa-icon-badge mx-auto mb-3">{v.icon}</span>
                  <h3 className="h5 fw-bold">{v.title}</h3>
                  <p className="text-muted small mb-0">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY + TIMELINE */}
      <section className="section bg-cream-deep">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              {/* Carrusel */}
              <div
                onMouseEnter={() => (encima.current = true)}
                onMouseLeave={() => (encima.current = false)}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "1.5rem",
                  boxShadow: "0 20px 40px rgba(31,82,51,0.15)",
                  aspectRatio: "4 / 3",
                }}
              >
                <div
                  className="d-flex"
                  style={{
                    height: "100%",
                    transform: `translateX(-${activo * 100}%)`,
                    transition: "transform 0.5s ease",
                  }}
                >
                  {timeline.map((t, i) => (
                    <img
                      key={i}
                      src={t.image}
                      alt={t.alt}
                      aria-hidden={i !== activo}
                      className="flex-shrink-0"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ))}
                </div>

                {/* Botones internos */}
                <button
                  type="button"
                  onClick={() => seleccionar((activo - 1 + timeline.length) % timeline.length)}
                  aria-label="Imagen anterior"
                  className="d-flex align-items-center justify-content-center border-0 text-white"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: 12,
                    transform: "translateY(-50%)",
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.45)",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
                    <ArrowRightIcon size={20} />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => seleccionar((activo + 1) % timeline.length)}
                  aria-label="Imagen siguiente"
                  className="d-flex align-items-center justify-content-center border-0 text-white"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: 12,
                    transform: "translateY(-50%)",
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.45)",
                    cursor: "pointer",
                  }}
                >
                  <ArrowRightIcon size={20} />
                </button>

                {/* Franja superior */}
                <div
                  className="d-flex justify-content-between align-items-center text-white"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 0,
                    padding: "0.4rem 1.25rem",
                    background: "rgba(0,0,0,0.6)",
                  }}
                >
                  <strong>{timeline[activo].year}</strong>
                  <span className="small">
                    {activo + 1} / {timeline.length}
                  </span>
                </div>

                {/* Descripción */}
                <div
                  aria-live="polite"
                  className="text-white small"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    padding: "0.75rem 1.25rem",
                    background: "rgba(0,0,0,0.85)",
                  }}
                >
                  <p style={{ marginBottom: "5px", fontSize: "1.1rem" }}><b>{timeline[activo].desc}</b></p>
                </div>
              </div>

              {/* Puntos de navegación */}
              <div className="d-flex justify-content-center gap-2 mt-3">
                {timeline.map((t, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => seleccionar(i)}
                    aria-label={`Ver imagen de ${t.year}: ${t.text}`}
                    aria-current={i === activo}
                    className="border-0 p-0"
                    style={{
                      width: i === activo ? 28 : 10,
                      height: 10,
                      borderRadius: 5,
                      background: i === activo ? "var(--mqa-green)" : "rgba(31,82,51,0.25)",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="col-lg-7">
              <p className="eyebrow mb-2">Nuestra historia</p>
              <h2 className="fw-bold mb-4 text-balance">De un comedor de barrio a toda una comunidad</h2>
              <div className="d-flex flex-column gap-2">
                {timeline.map((t, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => seleccionar(i)}
                    aria-current={i === activo}
                    className="d-flex gap-3 w-100 text-start border-0 p-2"
                    style={{
                      borderRadius: "1.25rem",
                      background: i === activo ? "rgba(31,82,51,0.10)" : "transparent",
                      opacity: i === activo ? 1 : 0.7,
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      className="flex-shrink-0 fw-bold d-flex align-items-center justify-content-center"
                      style={{
                        paddingLeft: "1rem",
                        paddingRight: "1rem",
                        borderRadius: "1rem",
                        background: i === activo ? "var(--mqa-green-dark)" : "var(--mqa-green)",
                        color: "#fff",
                        fontFamily: "Fraunces, serif",
                      }}
                    >
                      {t.year}
                    </div>
                    <p className="mb-0 align-self-center">{t.text}</p>
                  </button>
                ))}
                <h1 className="display-5 fw-bold mb-3 text-balance">Y continuamos a día de hoy...</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center mb-5">
                <p className="eyebrow mb-2">Preguntas frecuentes</p>
                <h2 className="fw-bold text-balance">Resolvemos tus dudas</h2>
              </div>
              <div className="accordion" id="faqAccordion">
                {faqs.map((f, i) => (
                  <div className="accordion-item border-0 mb-3 mqa-card" key={i}>
                    <h3 className="accordion-header">
                      <button
                        className="accordion-button collapsed fw-bold bg-transparent"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq${i}`}
                        aria-expanded="false"
                        aria-controls={`faq${i}`}
                      >
                        {f.q}
                      </button>
                    </h3>
                    <div id={`faq${i}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                      <div className="accordion-body text-muted">{f.a}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-5">
        <div className="container">
          <div
            className="p-5 text-center"
            style={{ background: "var(--mqa-green-dark)", color: "#fff", borderRadius: "1.75rem" }}
          >
            <h2 className="fw-bold mb-3 text-balance">¿Listo para formar parte del cambio?</h2>
            <p className="fs-5 mb-4 mx-auto text-pretty" style={{ maxWidth: 520, opacity: 0.9 }}>
              Tu apoyo hace posible que sigamos llevando comida y esperanza a los niños.
            </p>
            <Link to="/donar" className="btn btn-amber btn-lg d-inline-flex align-items-center gap-2">
              Colaborar ahora <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}