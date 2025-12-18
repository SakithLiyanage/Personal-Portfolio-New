import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, MeshWobbleMaterial, Torus, Icosahedron, Octahedron } from '@react-three/drei'
import * as THREE from 'three'

const FloatingGeometry = ({ position = [0, 0, 0] }) => {
  const groupRef = useRef()
  const torusRef = useRef()
  const icosahedronRef = useRef()
  const innerSphereRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime

    // Main group rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.1
    }

    // Torus rotation
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.3
      torusRef.current.rotation.z = time * 0.2
    }

    // Icosahedron counter-rotation
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.y = -time * 0.4
      icosahedronRef.current.rotation.z = time * 0.15
    }

    // Inner sphere pulsing
    if (innerSphereRef.current) {
      const scale = 1 + Math.sin(time * 2) * 0.1
      innerSphereRef.current.scale.setScalar(scale)
    }
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Outer Torus */}
      <mesh ref={torusRef}>
        <torusGeometry args={[3, 0.1, 16, 100]} />
        <meshStandardMaterial
          color="#0ff"
          emissive="#0ff"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Second Torus - perpendicular */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.08, 16, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Third Torus - diagonal */}
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[2, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Icosahedron wireframe */}
      <mesh ref={icosahedronRef}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Inner glowing sphere */}
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <MeshDistortMaterial
          color="#0ff"
          emissive="#0ff"
          emissiveIntensity={1}
          distort={0.3}
          speed={2}
          roughness={0}
          metalness={0.5}
        />
      </mesh>

      {/* Core light point */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Orbiting small spheres */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <OrbitingSphere key={i} index={i} />
      ))}
    </group>
  )
}

// Small spheres orbiting the main geometry
const OrbitingSphere = ({ index }) => {
  const meshRef = useRef()
  const radius = 4 + (index % 2) * 0.5
  const speed = 0.5 + index * 0.1
  const offset = (index * Math.PI * 2) / 6

  useFrame((state) => {
    const time = state.clock.elapsedTime * speed + offset
    
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(time) * radius
      meshRef.current.position.y = Math.sin(time * 0.5) * 1
      meshRef.current.position.z = Math.sin(time) * radius
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial
        color={index % 2 === 0 ? '#0ff' : '#a855f7'}
        emissive={index % 2 === 0 ? '#0ff' : '#a855f7'}
        emissiveIntensity={2}
      />
    </mesh>
  )
}

export default FloatingGeometry
