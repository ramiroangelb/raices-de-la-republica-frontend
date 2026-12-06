import { Link } from "react-router-dom"
import { useEffect, useRef, useState } from "react"

const whatsapp_src = "/whatsapp-svgrepo-com.svg"
const mail_src = "/mail-svgrepo-com.svg"
const map_src = "/map-pin-svgrepo-com.svg"
const instagram_src = "/instagram-svgrepo-com.svg"

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: { sitekey: string; theme?: string; appearance?: string },
  ) => string
  reset: (id?: string) => void
}

function getTurnstile() {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile
}

export default function Footer() {
  const [correo, setCorreo] = useState("")
  const [enviando, setEnviando] = useState(false)
  const turnstileRef = useRef<HTMLDivElement>(null)
  const turnstileId = useRef<string | undefined>(undefined)

  useEffect(() => {
    const intervalo = setInterval(() => {
      const turnstile = getTurnstile()
      if (turnstile && turnstileRef.current) {
        clearInterval(intervalo)
        turnstileId.current = turnstile.render(turnstileRef.current, {
          sitekey: "0x4AAAAAAFkZgixV7kpcwTIB",
          theme: "dark",
          appearance: "interaction-only",
        })
      }
    }, 200)
    return () => clearInterval(intervalo)
  }, [])

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    if (enviando) return

    const datos = new FormData(e.currentTarget)
    if (!datos.get("cf-turnstile-response")) {
      alert("Espera un momento a que termine la verificación e inténtalo de nuevo.")
      return
    }

    setEnviando(true)

    try {
      const respuesta = await fetch("https://formspree.io/f/meaaejpl", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: datos,
      })

      if (!respuesta.ok) throw new Error("Error al enviar")

      setCorreo("")
      alert("¡Gracias por suscribirte! Pronto recibirás novedades de la ONG.")
    } catch {
      alert("No pudimos registrar tu correo. Inténtalo nuevamente.")
    } finally {
      setEnviando(false)
      getTurnstile()?.reset(turnstileId.current)
    }
  }

  return (
    <footer className="mqa-footer pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                src="/logo_raices_solitario.png"
                alt="Logo de Raíces de la República"
                width={48}
                height={48}
                style={{ borderRadius: "50%", background: "#fff" }}
              />
              <span className="mt-1 p-lg-1 fw-bolder fs-5 text-white">Raíces de la República</span>
            </div>
            <p className="mb-0" style={{ maxWidth: 320 }}>
              Trabajamos cada día construyendo un futuro brillante para los niños. Tu ayuda transforma vidas.
            </p>
          </div>

          <div className="col-12 col-sm-6 col-lg-2">
            <h6 className="text-white fw-bold mb-3">Navegación</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/informacion">Información</Link></li>
              <li><Link to="/donar">Donar</Link></li>
            </ul>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <h6 className="text-white fw-bold mb-3">Contacto</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0" style={{overflowWrap: "anywhere"}}>
              <li><a href="mailto:raicesdelarepublica@gmail.com?bcc=ramiroangelb@gmail.com&subject=Contacto%20ONG%3A"><img style={{marginRight:"10px",marginBottom:"5px"}} width={"20px"} src={mail_src} alt="mail" />raicesdelarepublica@gmail.com</a></li>
              <li><a target="_blank" href="https://wa.me/5492216198495?text=¡Hola!%20Me%20pongo%20en%20contacto%20con%20la%20ONG%20Raíces%20de%20la%20Republica%20a%20través%20de%20la%20página%20web"><img style={{marginLeft:"-2px",marginRight:"5px",marginBottom:"5px"}} width={"25px"} src={whatsapp_src} alt="WhatsApp"/>+54 9 221-6198495</a></li>
              <li><a target="_blank" href="https://maps.app.goo.gl/Ev1pfC4ziYW2RZA7A"><img style={{marginRight:"10px",marginBottom:"5px"}} width={"20px"} src={map_src} alt="Mapa" />33 bis, e/146 y 147 N°2570 - La Plata</a></li>
              <li><a target="_blank" href="https://www.instagram.com/ong.raices"><img style={{marginRight:"10px",marginBottom:"5px"}} width={"20px"} src={instagram_src} alt="Instagram" />@ong.raices</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h6 className="text-white fw-bold mb-3">Recibe novedades</h6>
            <form className="d-flex flex-column gap-2" onSubmit={handleSubmit}>
              <div className="d-flex gap-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="form-control flex-grow-1"
                  style={{ minWidth: 0 }}
                  placeholder="Tu correo"
                  aria-label="Tu correo electrónico"
                  required
                  disabled={enviando}
                />
                <button
                  className="btn btn-amber flex-shrink-0 text-nowrap px-3"
                  type="submit"
                  disabled={enviando}
                >
                  {enviando ? (
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-label="Enviando"
                    />
                  ) : (
                    "Suscribirse"
                  )}
                </button>
              </div>

              {/* Campo trampa contra bots */}
              <input
                type="text"
                name="_gotcha"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Widget de Cloudflare Turnstile */}
              <div ref={turnstileRef} />
            </form>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: "rgba(255,255,255,0.15)" }} />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small">
          <span>© {new Date().getFullYear()} Raíces de la República. ONG sin fines de lucro.</span>
          <span>Hecho con propósito · Transparencia · Compromiso</span>
          <span><a href="https://www.linkedin.com/in/ramiro-bahilez/" target="_blank">Desarrollado por Ramiro Bahilez</a></span>
        </div>
      </div>
    </footer>
  )
}