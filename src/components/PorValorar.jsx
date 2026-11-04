import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MessageSquareHeart, CircleCheck } from 'lucide-react'
import Estrellas, { ETIQUETAS as etiquetas, COLORES as colores } from './Estrellas.jsx'
import { fechaCorta } from '../fechas.js'
import { desplegar, toque } from '../animaciones.js'

// Tarjeta que insiste, con calma, en que el estudiante valore las asesorías ya vividas: una a la vez,
// estrellas grandes que responden al cursor y un comentario que aparece al elegir.
function PorValorar({ pendientes, valorar }) {
  const [omitidas, setOmitidas] = useState([])
  const [estrellas, setEstrellas] = useState(0)
  const [previa, setPrevia] = useState(0)
  const [comentario, setComentario] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [gracias, setGracias] = useState(false)

  const visibles = pendientes.filter((asesoria) => !omitidas.includes(asesoria.id))
  const actual = visibles[0]
  const mostrada = previa || estrellas

  async function enviar() {
    setEnviando(true)
    const bien = await valorar(actual.id, estrellas, comentario)
    setEnviando(false)
    if (!bien) return
    setEstrellas(0)
    setComentario('')
    setGracias(true)
    setTimeout(() => setGracias(false), 2500)
  }

  function omitir() {
    setOmitidas([...omitidas, actual.id])
    setEstrellas(0)
    setComentario('')
  }

  if (gracias && !actual) {
    return (
      <motion.p
        {...desplegar}
        className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-2xl px-5 py-4 mt-6"
      >
        <CircleCheck size={16} />
        ¡Gracias! Tu opinión ayuda a mejorar las asesorías.
      </motion.p>
    )
  }

  if (pendientes.length === 0) return null

  if (!actual) {
    return (
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400 mt-6">
        Tienes {pendientes.length} {pendientes.length === 1 ? 'asesoría' : 'asesorías'} sin valorar.
        <button onClick={() => setOmitidas([])} className="text-red-400 hover:text-red-300 font-semibold">
          Valorar ahora
        </button>
      </p>
    )
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0, boxShadow: ['0 0 0 0 rgba(220,38,38,0)', '0 0 0 6px rgba(220,38,38,0.12)', '0 0 0 0 rgba(220,38,38,0)'] }}
      transition={{ opacity: { duration: 0.2 }, y: { duration: 0.2 }, boxShadow: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }}
      className="bg-primario/10 border border-primario/40 rounded-2xl p-5 mt-6"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-red-300">
          <MessageSquareHeart size={17} />
          ¿Cómo te fue en tu asesoría?
        </p>
        {visibles.length > 1 && (
          <span className="text-xs text-zinc-400 tabular-nums">{visibles.length} por valorar</span>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={actual.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.18 }}
        >
          <p className="text-lg font-semibold mt-3">{actual.materia}</p>
          <p className="text-sm text-zinc-400">
            {actual.tutor} · {fechaCorta(actual.fecha)}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-4">
            <Estrellas cantidad={mostrada} alCambiar={setEstrellas} alPasar={setPrevia} tamano={34} />
            <span className={'text-sm font-semibold h-5 ' + colores[mostrada]}>{etiquetas[mostrada]}</span>
          </div>

          <AnimatePresence initial={false}>
            {estrellas > 0 && (
              <motion.div {...desplegar} className="overflow-hidden">
                <textarea
                  rows={2}
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  placeholder={estrellas <= 3 ? '¿Qué podríamos mejorar? (opcional)' : '¿Qué fue lo mejor? (opcional)'}
                  className="w-full mt-4 bg-fondo border border-borde rounded-lg px-3 py-2 text-sm outline-none focus:border-acento resize-none"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-3 mt-4">
            <motion.button
              {...toque}
              disabled={estrellas === 0 || enviando}
              onClick={enviar}
              className="bg-primario hover:bg-red-700 disabled:opacity-40 rounded-lg px-5 py-2 text-sm font-semibold"
            >
              Enviar valoración
            </motion.button>
            <button onClick={omitir} className="text-sm text-zinc-400 hover:text-white">
              Ahora no
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  )
}

export default PorValorar
