import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

const Lights = ({ scrollProgress }) => {
  const spotLightRef = useRef()
  const pointLight1Ref = useRef()
  const pointLight2Ref = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime

    // Animate point lights
    if (pointLight1Ref.current) {
      pointLight1Ref.current.position.x = Math.sin(time * 0.5) * 5
      pointLight1Ref.current.position.y = Math.cos(time * 0.3) * 3
    }

    if (pointLight2Ref.current) {
      pointLight2Ref.current.position.x = Math.cos(time * 0.4) * 5
      pointLight2Ref.current.position.z = Math.sin(time * 0.3) * 3
    }

    // Change light intensity based on scroll
    if (spotLightRef.current) {
      spotLightRef.current.intensity = 0.5 + scrollProgress * 0.3
    }
  })

  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.1} />

      {/* Main spotlight */}
      <spotLight
        ref={spotLightRef}
        position={[10, 10, 10]}
        angle={0.4}
        penumbra={0.5}
        intensity={0.5}
        color="#ffffff"
        castShadow
      />

      {/* Cyan accent light */}
      <pointLight
        ref={pointLight1Ref}
        position={[5, 3, 5]}
        intensity={2}
        color="#0ff"
        distance={20}
        decay={2}
      />

      {/* Purple accent light */}
      <pointLight
        ref={pointLight2Ref}
        position={[-5, -2, 3]}
        intensity={2}
        color="#a855f7"
        distance={20}
        decay={2}
      />

      {/* Blue rim light */}
      <pointLight
        position={[0, 5, -10]}
        intensity={1}
        color="#3b82f6"
        distance={30}
        decay={2}
      />

      {/* Directional light for overall scene */}
      <directionalLight
        position={[0, 10, 5]}
        intensity={0.3}
        color="#ffffff"
      />
    </>
  )
}

export default Lights
