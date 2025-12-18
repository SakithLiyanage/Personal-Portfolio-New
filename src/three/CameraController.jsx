import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CameraController = ({ scrollProgress }) => {
  const { camera } = useThree()
  const targetPosition = useRef(new THREE.Vector3(0, 0, 10))
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0))

  useEffect(() => {
    // Define camera positions for different scroll sections
    // 0-0.16: Hero (section 1)
    // 0.16-0.33: About (section 2)
    // 0.33-0.5: Skills (section 3)
    // 0.5-0.66: Projects (section 4)
    // 0.66-0.83: Services (section 5)
    // 0.83-1: Contact (section 6)

    if (scrollProgress < 0.16) {
      // Hero - front view with slight upward angle
      targetPosition.current.set(0, 0, 10 - scrollProgress * 10)
      targetLookAt.current.set(0, 0, 0)
    } else if (scrollProgress < 0.33) {
      // About - move to the right
      const t = (scrollProgress - 0.16) / 0.17
      targetPosition.current.set(3 * t, 1 * t, 8 - t * 2)
      targetLookAt.current.set(0, 0, -5)
    } else if (scrollProgress < 0.5) {
      // Skills - circular view
      const t = (scrollProgress - 0.33) / 0.17
      targetPosition.current.set(5 - t * 5, 2 - t, 6 - t * 2)
      targetLookAt.current.set(0, 0, -10)
    } else if (scrollProgress < 0.66) {
      // Projects - move up and back
      const t = (scrollProgress - 0.5) / 0.16
      targetPosition.current.set(0, 3 - t * 2, 5 + t)
      targetLookAt.current.set(0, -2, -15)
    } else if (scrollProgress < 0.83) {
      // Services - side angle
      const t = (scrollProgress - 0.66) / 0.17
      targetPosition.current.set(-3 * t, 1, 6 + t)
      targetLookAt.current.set(0, 0, -20)
    } else {
      // Contact - zoom out final view
      const t = (scrollProgress - 0.83) / 0.17
      targetPosition.current.set(-3 + t * 3, 1 - t, 7 + t * 5)
      targetLookAt.current.set(0, 0, -25)
    }
  }, [scrollProgress])

  useFrame(() => {
    // Smoothly interpolate camera position
    camera.position.lerp(targetPosition.current, 0.05)
    
    // Create a look-at target and smoothly rotate towards it
    const currentLookAt = new THREE.Vector3()
    camera.getWorldDirection(currentLookAt)
    currentLookAt.add(camera.position)
    
    currentLookAt.lerp(targetLookAt.current, 0.05)
    camera.lookAt(targetLookAt.current)
  })

  return null
}

export default CameraController
