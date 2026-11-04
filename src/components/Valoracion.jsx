import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Send } from 'lucide-react'
import Estrellas, { ETIQUETAS, COLORES } from './Estrellas.jsx'
import { desplegar, toque } from '../animaciones.js'

const BUENAS = ['Explicó con claridad', 'Resolvió mis dudas', 'Fue puntual', 'Me ayudó a avanzar']
const MALAS = ['Faltó claridad', 'Faltó tiempo', 'No resolvió mis dudas', 'Llegó tarde']

// Estrellas y comentario del estudiante sobre una asesoría que ya pasó. Al elegir estrellas aparecen
// frases rápidas y el campo de comentario; ya guardada, se ve como un resumen que se puede editar.
function Valoracion({ asesoria, valorar }) {
  const guardada = asesoria.miValoracion || 0
  const [estrellas, setEstrellas] = useState(guardada)
  const [previa, setPrevia] = useState(0)
  const [comentario, setComentario] = useState(asesoria.miComentario || '')
  const [editando, setEditando] = useState(false)
  const [enviando, setEnviando] = useState(false)

  const cambio = estrellas !== guardada || comentario !== (asesoria.miComentario || '')
  const mostrarCampo = estrellas > 0 && (guardada === 0 || cambio || editando)
  const mostrada = previa || estrellas
  const frases = estrellas >= 4 ? BUENAS : MALAS

  function alternar(frase) {
    setComentario((actual) =>
      actual.includes(frase)
        ? actual.replace(frase, '').replace(/\.\s*\./g, '.').replace(/^[\s.]+|[\s]+$/g, '')
        : (actual.trim() ? actual.trim().replace(/\.?$/, '. ') : '') + frase
    )
  }

  async function guardar() {
    setEnviando(true)
    await valorar(asesoria.id, estrellas, comentario)
    setEnviando(false)
    setEditando(false)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Estrellas cantidad={mostrada} alCambiar={setEstrellas} alPasar={setPrevia} tamano={24} />
        <span className={'text-sm font-semibold h-5 ' + COLORES[mostrada]}>{ETIQUETAS[mostrada]}</span>
      </div>

      <AnimatePresence initial={false}>
        {mostrarCampo && (
          <motion.div {...desplegar} className="overflow-hidden">
            <div className="flex flex-wrap gap-1.5 mt-3">
              {frases.map((frase) => (
                <button
                  key={frase}
                  type="button"
                  onClick={() => alternar(frase)}
                  className={
                    'text-xs px-2.5 py-1 rounded-full border transition-colors ' +
                    (comentario.includes(frase)
                      ? 'bg-primario/15 border-primario/50 text-red-200'
                      : 'border-borde text-zinc-400 hover:text-white hover:border-zinc-500')
                  }
                >
                  {frase}
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder={estrellas <= 3 ? '¿Qué podríamos mejorar? (opcional)' : '¿Qué fue lo mejor? (opcional)'}
              className="w-full mt-2.5 bg-fondo border border-borde rounded-lg px-3 py-2 text-sm outline-none focus:border-acento resize-none"
            />
            <motion.button
              {...toque}
              disabled={estrellas === 0 || (guardada > 0 && !cambio) || enviando}
              onClick={guardar}
              className="flex items-center gap-1.5 mt-2.5 bg-primario hover:bg-red-700 disabled:opacity-40 rounded-lg px-4 py-1.5 text-sm font-semibold"
            >
              <Send size={13} />
              {guardada > 0 ? 'Actualizar valoración' : 'Enviar valoración'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {!mostrarCampo && guardada > 0 && (
        <p className="text-xs text-zinc-400 mt-2">
          {asesoria.miComentario && <span className="italic text-zinc-300">“{asesoria.miComentario}” · </span>}
          <button onClick={() => setEditando(true)} className="hover:text-white underline-offset-2 hover:underline">
            Editar
          </button>
        </p>
      )}
    </div>
  )
}

export default Valoracion
