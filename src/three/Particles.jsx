import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const Particles = ({ count = 500 }) => {
  const meshRef = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  // Generate particle positions
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50 - 10,
      ],
      scale: Math.random() * 0.05 + 0.02,
      speed: Math.random() * 0.5 + 0.1,
      offset: Math.random() * Math.PI * 2,
    }))
  }, [count])

  useFrame((state) => {
    const time = state.clock.elapsedTime

    particles.forEach((particle, i) => {
      // Update position with gentle floating motion
      dummy.position.set(
        particle.position[0] + Math.sin(time * particle.speed + particle.offset) * 0.5,
        particle.position[1] + Math.cos(time * particle.speed + particle.offset) * 0.5,
        particle.position[2]
      )
      
      // Pulsing scale effect
      const scale = particle.scale * (1 + Math.sin(time * 2 + particle.offset) * 0.2)
      dummy.scale.setScalar(scale)
      
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        color="#0ff"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </instancedMesh>
  )
}

export default Particles
