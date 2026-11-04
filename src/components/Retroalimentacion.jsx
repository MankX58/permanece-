import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MessageSquareText, CheckCheck, Send, Clock } from 'lucide-react'
import { toque } from '../animaciones.js'

const APARTADOS = ['Temas vistos', 'Avances', 'Para seguir']
const MINIMO = 40

// Mensaje que el mentor deja al estudiante al terminar la sesión. Los apartados arman el texto sin
// obligar a nada, y la barra avisa cuándo ya dice algo útil.
export function EditorRetro({ asesoria, guardarResumen }) {
  const guardado = asesoria.resumen || ''
  const [texto, setTexto] = useState(guardado)
  const [enviando, setEnviando] = useState(false)
  const campo = useRef(null)

  const largo = texto.trim().length
  const enviada = guardado !== ''
  const sinCambios = texto.trim() === guardado
  const destino = asesoria.privada ? asesoria.asistentes?.[0]?.nombre || 'el estudiante' : 'los estudiantes'

  function agregar(apartado) {
    setTexto((actual) => (actual.trim() ? actual.replace(/\s+$/, '') + '\n' : '') + apartado + ': ')
    campo.current?.focus()
  }

  async function enviar() {
    setEnviando(true)
    await guardarResumen(asesoria.id, texto)
    setEnviando(false)
  }

  return (
    <div
      className={
        'rounded-xl border p-4 transition-colors ' +
        (enviada && sinCambios ? 'bg-emerald-500/5 border-emerald-500/25' : 'bg-primario/5 border-primario/30')
      }
    >
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <MessageSquareText size={16} className="text-acento shrink-0" />
          Retroalimentación para {destino}
        </p>
        {enviada && sinCambios ? (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 shrink-0">
            <CheckCheck size={14} /> Enviada
          </span>
        ) : (
          <span className="flex items-center gap-1 text-xs font-semibold text-acento shrink-0">
            <Clock size={13} /> {enviada ? 'Con cambios' : 'Pendiente'}
          </span>
        )}
      </div>
      <p className="text-xs text-zinc-400 mt-1">Le llega como notificación y la verá en el detalle de la sesión.</p>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {APARTADOS.map((apartado) => (
          <button
            key={apartado}
            type="button"
            disabled={texto.includes(apartado + ':')}
            onClick={() => agregar(apartado)}
            className="text-xs font-semibold px-2.5 py-1 rounded-full border border-borde text-zinc-300 hover:border-acento hover:text-white disabled:opacity-40 disabled:hover:border-borde transition-colors"
          >
            + {apartado}
          </button>
        ))}
      </div>

      <textarea
        ref={campo}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={5}
        placeholder="¿Qué trabajaron, cómo lo vio y qué debería practicar antes de la próxima?"
        className="w-full mt-3 bg-fondo border border-borde rounded-lg px-3 py-2.5 text-sm leading-relaxed outline-none focus:border-acento transition-colors resize-y"
      />

      <div className="flex items-center gap-3 mt-3">
        <div className="flex-1 min-w-0">
          <div className="h-1 rounded-full bg-borde overflow-hidden">
            <motion.div
              className={'h-full rounded-full ' + (largo >= MINIMO ? 'bg-emerald-400' : 'bg-acento')}
              initial={false}
              animate={{ width: Math.min(100, (largo / MINIMO) * 100) + '%' }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <p className="text-xs text-zinc-400 mt-1.5">
            {largo === 0
              ? 'Escribe algo concreto: una recomendación vale más que un “bien”.'
              : largo < MINIMO
                ? 'Un poco más de detalle le servirá más.'
                : 'Listo para enviar.'}
          </p>
        </div>
        <motion.button
          {...toque}
          disabled={largo === 0 || sinCambios || enviando}
          onClick={enviar}
          className="flex items-center gap-1.5 bg-primario hover:bg-red-700 disabled:opacity-40 rounded-lg px-4 py-2 text-sm font-semibold shrink-0"
        >
          <Send size={14} />
          {enviada ? 'Actualizar y avisar' : 'Guardar y avisar'}
        </motion.button>
      </div>
    </div>
  )
}

// Cada línea "Apartado: texto" se muestra con el apartado destacado; lo demás va como párrafo.
function Linea({ linea }) {
  const partes = linea.match(/^(Temas vistos|Avances|Para seguir):\s*(.*)$/)
  if (!partes) return <p>{linea}</p>
  return (
    <p>
      <span className="block text-xs font-semibold uppercase tracking-wide text-acento mb-0.5">{partes[1]}</span>
      {partes[2]}
    </p>
  )
}

// Lo que el estudiante lee de su mentor: se destaca cuando hay mensaje y se promete aviso cuando no.
export function MensajeMentor({ asesoria }) {
  const lineas = (asesoria.resumen || '').split('\n').filter((l) => l.trim())

  return (
    <AnimatePresence mode="wait" initial={false}>
      {lineas.length > 0 ? (
        <motion.div
          key="mensaje"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-3 rounded-xl bg-primario/5 border border-primario/25 p-4"
        >
          <span className="w-9 h-9 rounded-full bg-primario/20 text-red-300 text-sm font-bold grid place-items-center shrink-0">
            {asesoria.tutor?.[0]?.toUpperCase() || 'M'}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{asesoria.tutor}</p>
            <p className="text-xs text-zinc-400">Dejó esta retroalimentación sobre tu sesión</p>
            <div className="text-sm text-zinc-200 leading-relaxed space-y-2 mt-2.5 break-words">
              {lineas.map((linea, i) => (
                <Linea key={i} linea={linea} />
              ))}
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.p
          key="vacio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 rounded-xl border border-dashed border-borde px-4 py-3 text-sm text-zinc-400"
        >
          <Clock size={15} className="shrink-0" />
          Tu mentor aún no deja retroalimentación. Te avisaremos cuando la publique.
        </motion.p>
      )}
    </AnimatePresence>
  )
}
