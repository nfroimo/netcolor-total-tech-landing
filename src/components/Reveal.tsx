import { motion, type Variants } from 'framer-motion'
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'

type RevealProps<T extends ElementType> = {
  as?: T
  children: ReactNode
  delay?: number
  y?: number
  amount?: number
  once?: boolean
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

/**
 * Reveal al scroll: fade + translate corto. Con prefers-reduced-motion (MotionConfig
 * reducedMotion="user") el translate se anula y sólo queda el fade.
 */
export function Reveal<T extends ElementType = 'div'>({
  as,
  children,
  delay = 0,
  y = 22,
  amount = 0.25,
  once = true,
  className,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  const MotionTag = motion.create(Tag)
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } },
  }
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/** Contenedor que escalona el reveal de sus hijos `RevealItem`. */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  amount = 0.2,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  amount?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}
