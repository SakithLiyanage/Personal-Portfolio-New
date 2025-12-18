import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Stars, useTexture } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'

import CameraController from './CameraController'
import Lights from './Lights'
import Particles from './Particles'
import DeveloperRoom from './DeveloperRoom'
import FloatingGeometry from './FloatingGeometry'
import SkillOrbs from './SkillOrbs'

const Scene = ({ scrollProgress, mousePosition }) => {
  const groupRef = useRef()
  const { viewport } = useThree()

  // Apply mouse movement parallax to the scene
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mousePosition.x * 0.1,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mousePosition.y * 0.05,
        0.05
      )
    }
  })

  return (
    <>
      {/* Camera Controller - moves based on scroll */}
      <CameraController scrollProgress={scrollProgress} />

      {/* Lighting Setup */}
      <Lights scrollProgress={scrollProgress} />

      {/* Environment */}
      <Environment preset="night" />
      
      {/* Stars Background */}
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Main Scene Group */}
      <group ref={groupRef}>
        {/* Floating Particles */}
        <Particles count={500} />

        {/* Developer Room - Hero Section */}
        <Float
          speed={1.5}
          rotationIntensity={0.3}
          floatIntensity={0.5}
          floatingRange={[-0.1, 0.1]}
        >
          <DeveloperRoom scrollProgress={scrollProgress} />
        </Float>

        {/* Hero Section - Floating Geometry */}
        <Float
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={1}
          floatingRange={[-0.2, 0.2]}
        >
          <FloatingGeometry position={[0, 0, 0]} />
        </Float>

        {/* Skill Orbs - visible in skills section */}
        <SkillOrbs scrollProgress={scrollProgress} />

        {/* Decorative Elements */}
        <DecorativeElements scrollProgress={scrollProgress} />
      </group>

      {/* Post Processing Effects */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          intensity={0.5}
          radius={0.8}
        />
        <Vignette offset={0.3} darkness={0.5} />
        <ChromaticAberration offset={[0.0005, 0.0005]} />
      </EffectComposer>
    </>
  )
}

// Decorative floating elements that appear throughout the scene
const DecorativeElements = ({ scrollProgress }) => {
  const groupRef = useRef()
  
  const elements = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20 - scrollProgress * 50,
        (Math.random() - 0.5) * 20 - 10,
      ],
      scale: Math.random() * 0.3 + 0.1,
      speed: Math.random() * 0.5 + 0.5,
      type: Math.random() > 0.5 ? 'torus' : 'octahedron',
    }))
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.rotation.x += 0.002 * elements[i].speed
        child.rotation.y += 0.003 * elements[i].speed
        child.position.y += Math.sin(state.clock.elapsedTime + i) * 0.001
      })
    }
  })

  return (
    <group ref={groupRef}>
      {elements.map((el, i) => (
        <mesh key={i} position={el.position} scale={el.scale}>
          {el.type === 'torus' ? (
            <torusGeometry args={[1, 0.3, 16, 32]} />
          ) : (
            <octahedronGeometry args={[1]} />
          )}
          <meshStandardMaterial
            color={i % 2 === 0 ? '#0ff' : '#a855f7'}
            emissive={i % 2 === 0 ? '#0ff' : '#a855f7'}
            emissiveIntensity={0.3}
            transparent
            opacity={0.3}
            wireframe
          />
        </mesh>
      ))}
    </group>
  )
}

export default Scene
