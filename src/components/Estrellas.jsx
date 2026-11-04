import { motion } from 'motion/react'
import { Star } from 'lucide-react'

export const ETIQUETAS = ['', 'Muy mala', 'Mala', 'Regular', 'Buena', 'Excelente']
export const COLORES = ['', 'text-red-400', 'text-orange-400', 'text-yellow-400', 'text-lime-400', 'text-emerald-400']

// Con `alCambiar` las estrellas se pueden pulsar; `alPasar(n)` avisa sobre cuál está el cursor (0 al salir).
function Estrellas({ cantidad, alCambiar, alPasar, tamano = 16 }) {
  return (
    <div className="flex gap-0.5" onMouseLeave={alPasar ? () => alPasar(0) : undefined}>
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.button
          type="button"
          key={n}
          disabled={!alCambiar}
          aria-label={n + (n === 1 ? ' estrella' : ' estrellas')}
          onClick={alCambiar ? () => alCambiar(n) : undefined}
          onMouseEnter={alPasar ? () => alPasar(n) : undefined}
          onFocus={alPasar ? () => alPasar(n) : undefined}
          onBlur={alPasar ? () => alPasar(0) : undefined}
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 16, delay: n * 0.05 }}
          whileHover={alCambiar ? { scale: 1.3 } : undefined}
          whileTap={alCambiar ? { scale: 0.8, rotate: 20 } : undefined}
          className={'p-0 ' + (alCambiar ? 'cursor-pointer' : 'cursor-default')}
        >
          <Star
            size={tamano}
            className={n <= cantidad ? 'text-acento fill-acento' : 'text-zinc-500 fill-zinc-600'}
          />
        </motion.button>
      ))}
    </div>
  )
}

export default Estrellas
