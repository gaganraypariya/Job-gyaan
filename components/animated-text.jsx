'use client'

import { useEffect, useState } from 'react'

const words = ['Results', 'Exam Updates', 'Admit Cards', 'Syllabus', 'Answer Keys']

export default function AnimatedText() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setIndex((current) => (current + 1) % words.length)
        setVisible(true)
      }, 250)
    }, 2000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <span
      className={`inline-block text-white transition-all duration-300 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
      aria-live="polite"
    >
      {words[index]}
    </span>
  )
}
