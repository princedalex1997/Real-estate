import { useRef, useEffect } from 'react'
import Apartment from './Apartment'
import { useUI } from './context/AuthContext'

export default function RotatingApartment({scrollValue}) {
  const ref = useRef()
  const {opacity} =useUI()

  useEffect(() => {
    const onWheel = (e) => {
      e.preventDefault()
      ref.current.rotation.y += e.deltaY * 0.002
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <group ref={ref} className={`opacity-${opacity}`} >
        <Apartment  scrollValue={scrollValue}/>
    </group>
  )
}