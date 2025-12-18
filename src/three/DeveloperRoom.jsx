import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, RoundedBox, MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'

const DeveloperRoom = ({ scrollProgress }) => {
  const groupRef = useRef()
  const laptopRef = useRef()
  const monitorRef = useRef()
  const booksRef = useRef()

  // Visibility based on scroll
  const opacity = useMemo(() => {
    if (scrollProgress < 0.1) return 1
    if (scrollProgress < 0.2) return 1 - (scrollProgress - 0.1) / 0.1
    return 0
  }, [scrollProgress])

  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (laptopRef.current) {
      laptopRef.current.rotation.y = Math.sin(time * 0.5) * 0.1
    }

    if (monitorRef.current) {
      monitorRef.current.position.y = Math.sin(time * 0.8) * 0.05 + 0.5
    }

    if (booksRef.current) {
      booksRef.current.rotation.z = Math.sin(time * 0.3) * 0.02
    }
  })

  if (opacity <= 0) return null

  return (
    <group ref={groupRef} position={[4, -1, -2]} scale={0.8}>
      {/* Desk */}
      <Desk />

      {/* Laptop */}
      <group ref={laptopRef} position={[-0.8, 0.85, 0]}>
        <Laptop />
      </group>

      {/* Monitor */}
      <group ref={monitorRef} position={[0.8, 0.5, -0.3]}>
        <Monitor />
      </group>

      {/* Books Stack */}
      <group ref={booksRef} position={[-1.5, 0.85, -0.2]}>
        <BookStack />
      </group>

      {/* Coffee Mug */}
      <group position={[1.8, 0.85, 0.3]}>
        <CoffeeMug />
      </group>

      {/* Keyboard */}
      <group position={[0.8, 0.82, 0.4]}>
        <Keyboard />
      </group>

      {/* Ambient Neon Lights */}
      <NeonLights />

      {/* Floor reflection */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[10, 10]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={40}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.5}
        />
      </mesh>
    </group>
  )
}

// Desk Component
const Desk = () => {
  return (
    <group>
      {/* Desktop surface */}
      <RoundedBox args={[4, 0.1, 2]} radius={0.02} smoothness={4} position={[0, 0.8, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.7} />
      </RoundedBox>

      {/* Legs */}
      {[[-1.8, 0.4, 0.8], [1.8, 0.4, 0.8], [-1.8, 0.4, -0.8], [1.8, 0.4, -0.8]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.05, 0.05, 0.8, 16]} />
          <meshStandardMaterial color="#0a0a0f" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

// Laptop Component
const Laptop = () => {
  const screenRef = useRef()

  useFrame((state) => {
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  return (
    <group>
      {/* Base */}
      <RoundedBox args={[0.8, 0.03, 0.5]} radius={0.01} smoothness={4}>
        <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.3} />
      </RoundedBox>

      {/* Screen */}
      <group position={[0, 0.3, -0.2]} rotation={[-0.3, 0, 0]}>
        <RoundedBox args={[0.75, 0.5, 0.02]} radius={0.01} smoothness={4}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.5} />
        </RoundedBox>

        {/* Screen glow */}
        <mesh ref={screenRef} position={[0, 0, 0.02]}>
          <planeGeometry args={[0.65, 0.4]} />
          <meshStandardMaterial
            color="#0ff"
            emissive="#0ff"
            emissiveIntensity={0.5}
            toneMapped={false}
          />
        </mesh>

        {/* Code lines */}
        <group position={[0, 0, 0.025]}>
          {[0.12, 0.06, 0, -0.06, -0.12].map((y, i) => (
            <mesh key={i} position={[-0.15 + (i % 2) * 0.05, y, 0]}>
              <planeGeometry args={[0.35 - (i % 3) * 0.05, 0.02]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#00ff88' : '#00aaff'} transparent opacity={0.8} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  )
}

// Monitor Component
const Monitor = () => {
  const screenRef = useRef()

  useFrame((state) => {
    if (screenRef.current) {
      screenRef.current.material.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15
    }
  })

  return (
    <group>
      {/* Stand */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.3, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -0.45, 0.1]}>
        <boxGeometry args={[0.3, 0.02, 0.2]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Screen frame */}
      <RoundedBox args={[1.2, 0.7, 0.05]} radius={0.02} smoothness={4}>
        <meshStandardMaterial color="#0a0a0f" metalness={0.5} roughness={0.5} />
      </RoundedBox>

      {/* Screen */}
      <mesh ref={screenRef} position={[0, 0, 0.03]}>
        <planeGeometry args={[1.1, 0.6]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.4}
          toneMapped={false}
        />
      </mesh>

      {/* Skills text */}
      <Text
        position={[0, 0.15, 0.04]}
        fontSize={0.08}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/mono.ttf"
      >
        {'{ skills }'}
      </Text>

      <Text
        position={[0, 0, 0.04]}
        fontSize={0.05}
        color="#00ff88"
        anchorX="center"
        anchorY="middle"
      >
        React • Node.js • MongoDB
      </Text>

      <Text
        position={[0, -0.1, 0.04]}
        fontSize={0.05}
        color="#00aaff"
        anchorX="center"
        anchorY="middle"
      >
        TypeScript • Tailwind
      </Text>
    </group>
  )
}

// Book Stack Component
const BookStack = () => {
  const books = [
    { color: '#ff6b6b', height: 0.15, width: 0.4 },
    { color: '#4ecdc4', height: 0.12, width: 0.38 },
    { color: '#45b7d1', height: 0.14, width: 0.42 },
    { color: '#f9ca24', height: 0.1, width: 0.36 },
  ]

  let yOffset = 0

  return (
    <group>
      {books.map((book, i) => {
        const bookY = yOffset + book.height / 2
        yOffset += book.height

        return (
          <RoundedBox
            key={i}
            args={[book.width, book.height, 0.25]}
            radius={0.01}
            smoothness={4}
            position={[(i % 2) * 0.02, bookY, 0]}
            rotation={[0, (i % 2) * 0.05, 0]}
          >
            <meshStandardMaterial
              color={book.color}
              metalness={0.1}
              roughness={0.8}
            />
          </RoundedBox>
        )
      })}

      {/* "Education" label floating above */}
      <Text
        position={[0, 0.7, 0]}
        fontSize={0.06}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        📚 Education
      </Text>
    </group>
  )
}

// Coffee Mug Component
const CoffeeMug = () => {
  return (
    <group>
      {/* Mug body */}
      <mesh>
        <cylinderGeometry args={[0.06, 0.05, 0.12, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.6} />
      </mesh>

      {/* Coffee */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 16]} />
        <meshStandardMaterial color="#3d1f0d" metalness={0.1} roughness={0.3} />
      </mesh>

      {/* Handle */}
      <mesh position={[0.07, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.04, 0.01, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.6} />
      </mesh>

      {/* Steam particles */}
      <SteamParticles />
    </group>
  )
}

// Steam Particles
const SteamParticles = () => {
  const particlesRef = useRef()
  const count = 10

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.05
      pos[i * 3 + 1] = Math.random() * 0.15 + 0.1
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.05
    }
    return pos
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      const positions = particlesRef.current.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] += 0.002
        if (positions[i * 3 + 1] > 0.3) {
          positions[i * 3 + 1] = 0.1
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

// Keyboard Component
const Keyboard = () => {
  return (
    <group>
      <RoundedBox args={[0.5, 0.02, 0.2]} radius={0.005} smoothness={4}>
        <meshStandardMaterial color="#0a0a0f" metalness={0.5} roughness={0.5} />
      </RoundedBox>

      {/* Key rows */}
      {[0, 1, 2].map((row) =>
        Array.from({ length: 12 }).map((_, col) => (
          <mesh
            key={`${row}-${col}`}
            position={[-0.22 + col * 0.038, 0.015, -0.06 + row * 0.05]}
          >
            <boxGeometry args={[0.03, 0.01, 0.035]} />
            <meshStandardMaterial
              color="#1a1a2e"
              emissive={(row + col) % 5 === 0 ? '#0ff' : '#000'}
              emissiveIntensity={0.3}
            />
          </mesh>
        ))
      )}
    </group>
  )
}

// Neon Lights Component
const NeonLights = () => {
  const neonRef = useRef()

  useFrame((state) => {
    if (neonRef.current) {
      neonRef.current.children.forEach((child, i) => {
        if (child.material) {
          child.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.3
        }
      })
    }
  })

  return (
    <group ref={neonRef}>
      {/* Cyan neon strip */}
      <mesh position={[-2, 1.5, -1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial
          color="#0ff"
          emissive="#0ff"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>

      {/* Purple neon strip */}
      <mesh position={[2, 1.5, -1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>

      {/* Point lights for glow */}
      <pointLight position={[-2, 1.5, -0.5]} color="#0ff" intensity={2} distance={5} />
      <pointLight position={[2, 1.5, -0.5]} color="#a855f7" intensity={2} distance={5} />
    </group>
  )
}

export default DeveloperRoom
