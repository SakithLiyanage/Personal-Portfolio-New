import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Billboard } from '@react-three/drei'
import * as THREE from 'three'

const skills = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Node.js', color: '#339933' },
  { name: 'MongoDB', color: '#47A248' },
  { name: 'Express', color: '#ffffff' },
  { name: 'JavaScript', color: '#F7DF1E' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Git', color: '#F05032' },
  { name: 'Tailwind', color: '#06B6D4' },
]

const SkillOrbs = ({ scrollProgress }) => {
  const groupRef = useRef()
  
  // Position orbs in a spherical arrangement
  const orbPositions = useMemo(() => {
    return skills.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i) / skills.length)
      const theta = Math.sqrt(skills.length * Math.PI) * phi
      const radius = 6
      
      return [
        radius * Math.cos(theta) * Math.sin(phi),
        radius * Math.sin(theta) * Math.sin(phi) - 10, // Offset down for scroll
        radius * Math.cos(phi) - 15, // Push back in scene
      ]
    })
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  // Calculate visibility based on scroll progress
  const opacity = useMemo(() => {
    // Skills section is roughly 0.33-0.5 of scroll
    if (scrollProgress < 0.25) return 0
    if (scrollProgress < 0.33) return (scrollProgress - 0.25) / 0.08
    if (scrollProgress < 0.5) return 1
    if (scrollProgress < 0.58) return 1 - (scrollProgress - 0.5) / 0.08
    return 0
  }, [scrollProgress])

  if (opacity <= 0) return null

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {skills.map((skill, index) => (
        <SkillOrb
          key={skill.name}
          skill={skill}
          position={orbPositions[index]}
          index={index}
          opacity={opacity}
        />
      ))}
    </group>
  )
}

const SkillOrb = ({ skill, position, index, opacity }) => {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.3
      
      // Pulsing scale
      const scale = 1 + Math.sin(time * 2 + index) * 0.1
      meshRef.current.scale.setScalar(scale)
    }

    if (glowRef.current) {
      // Glow pulsing
      glowRef.current.material.opacity = 0.3 + Math.sin(time * 2 + index) * 0.1
    }
  })

  return (
    <group position={position}>
      {/* Main sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.5}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Glow effect */}
      <mesh ref={glowRef} scale={1.5}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial
          color={skill.color}
          transparent
          opacity={0.2 * opacity}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Skill label */}
      <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
        <Text
          position={[0, 0.9, 0]}
          fontSize={0.25}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          fillOpacity={opacity}
        >
          {skill.name}
        </Text>
      </Billboard>
    </group>
  )
}

export default SkillOrbs
