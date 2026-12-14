import { EN } from './en'

export type Idioma = 'es' | 'en'

const CLAVE = 'yacomi-idioma'
const valido = (x: unknown): x is Idioma => x === 'es' || x === 'en'

function guardar(i: Idioma) {
  try {
    localStorage.setItem(CLAVE, i)
  } catch {
    // sin almacenamiento, dura lo que dure la página
  }
}

/** ?lang=en en el enlace manda; luego lo elegido antes; si no, el idioma del navegador. */
function detectar(): Idioma {
  const url = new URL(window.location.href)
  const pedido = url.searchParams.get('lang')
  if (valido(pedido)) {
    guardar(pedido)
    url.searchParams.delete('lang')
    history.replaceState(null, '', url.pathname + url.search + url.hash)
    return pedido
  }
  try {
    const elegido = localStorage.getItem(CLAVE)
    if (valido(elegido)) return elegido
  } catch {
    // sigue con el del navegador
  }
  return (navigator.languages?.[0] ?? navigator.language ?? 'es').toLowerCase().startsWith('es') ? 'es' : 'en'
}

export const idioma: Idioma = detectar()
export const enIngles = idioma === 'en'
export const locale = enIngles ? 'en-GB' : 'es-ES'
document.documentElement.lang = idioma

/** Cambia el idioma y recarga, para que fechas, números y datos de ejemplo salgan ya en el nuevo. */
export function ponerIdioma(i: Idioma) {
  if (i === idioma) return
  guardar(i)
  window.location.reload()
}

/**
 * Traduce un texto escrito en castellano. Las variables van entre llaves: t('Hola, {nombre}', { nombre }).
 * Si falta la traducción se queda en castellano, nunca en blanco.
 */
export function t(es: string, vars?: Record<string, string | number>): string {
  const s = enIngles ? (EN[es] ?? es) : es
  return vars ? s.replace(/\{(\w+)\}/g, (_: string, k: string) => String(vars[k] ?? '')) : s
}

/** Singular o plural según n, con {n} disponible en el texto. */
export const tn = (n: number, uno: string, varios: string, vars?: Record<string, string | number>) =>
  t(n === 1 ? uno : varios, { n, ...vars })
