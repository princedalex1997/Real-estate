import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export default function HorizontalScroll() {
  const { camera } = useThree()

  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault()
      camera.position.x += e.deltaY * 0.02
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [camera])

  return null
}