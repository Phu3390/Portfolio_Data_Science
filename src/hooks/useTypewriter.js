import { useState, useEffect } from 'react'

export const useTypewriter = (strings, speed = 50, pauseTime = 1500) => {
  const [displayedText, setDisplayedText] = useState('')
  const [stringIndex, setStringIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    if (!strings || strings.length === 0) return

    const currentString = strings[stringIndex]
    let timeout

    if (isTyping) {
      if (charIndex < currentString.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentString.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)
        }, speed)
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false)
        }, pauseTime)
      }
    } else {
      if (stringIndex < strings.length - 1) {
        timeout = setTimeout(() => {
          setStringIndex(stringIndex + 1)
          setCharIndex(0)
          setDisplayedText('')
          setIsTyping(true)
        }, 500)
      }
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isTyping, stringIndex, strings, speed, pauseTime])

  return displayedText
}
