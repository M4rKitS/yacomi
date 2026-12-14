import { useState } from 'react'
import { enIngles, ponerIdioma } from '../lib/idioma'

/** Bandera de España sin escudo: a este tamaño no se distinguiría. */
function BanderaEspana() {
  return (
    <svg viewBox="0 0 24 16" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="24" height="16" fill="#AA151B" />
      <rect y="4" width="24" height="8" fill="#F1BF00" />
    </svg>
  )
}

/** Bandera de Estados Unidos simplificada: 13 franjas y el cantón con estrellas como puntos. */
function BanderaEEUU() {
  const franjas = Array.from({ length: 7 }, (_, i) => (
    <rect key={i} y={(i * 2 * 16) / 13} width="24" height={16 / 13} fill="#B22234" />
  ))
  const estrellas = []
  for (let fila = 0; fila < 4; fila++)
    for (let col = 0; col < 5; col++)
      estrellas.push(<circle key={`${fila}-${col}`} cx={1.2 + col * 2.05 + (fila % 2) * 0.5} cy={1.15 + fila * 1.9} r="0.42" fill="#fff" />)
  return (
    <svg viewBox="0 0 24 16" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="24" height="16" fill="#fff" />
      {franjas}
      <rect width="11" height={(7 * 16) / 13} fill="#3C3B6E" />
      {estrellas}
    </svg>
  )
}

/**
 * Interruptor de idioma: a la izquierda (apagado) castellano, a la derecha (encendido) inglés.
 * La bola lleva la bandera del idioma activo y se desliza antes de recargar la app en el otro idioma.
 */
export function SelectorIdioma() {
  const [ingles, setIngles] = useState(enIngles)

  function cambiar() {
    const siguiente = !ingles
    setIngles(siguiente)
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => ponerIdioma(siguiente ? 'en' : 'es'), reducido ? 0 : 220)
  }

  return (
    <button
      type="button"
      role="switch"
      className="interruptor-idioma"
      aria-checked={ingles}
      aria-label="English"
      title={ingles ? 'English → Español' : 'Español → English'}
      onClick={cambiar}
    >
      <span className="interruptor-fondo es"><BanderaEspana /></span>
      <span className="interruptor-fondo en"><BanderaEEUU /></span>
      <span className="interruptor-bola">{ingles ? <BanderaEEUU /> : <BanderaEspana />}</span>
    </button>
  )
}
