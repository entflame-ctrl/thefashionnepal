import { motion } from 'framer-motion'

const styles = {
  gold: 'bg-gold text-black hover:bg-champagne',
  ghost: 'border border-white/30 text-white hover:border-gold hover:text-gold',
}

// Shared CTA — renders an anchor when given href, a button when given onClick
export default function Button({ href, onClick, variant = 'gold', children, pulse = false, className = '' }) {
  const classes = `inline-block cursor-pointer px-8 py-3.5 font-body text-[13px] font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${styles[variant]} ${pulse ? 'glow-pulse' : ''} ${className}`
  const hover = { whileHover: { scale: 1.05 }, whileTap: { scale: 0.97 } }

  if (onClick) {
    return (
      <motion.button type="button" onClick={onClick} {...hover} className={classes}>
        {children}
      </motion.button>
    )
  }

  return (
    <motion.a
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
      {...hover}
      className={classes}
    >
      {children}
    </motion.a>
  )
}
