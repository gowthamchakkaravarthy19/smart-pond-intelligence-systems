
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function Fish({ position, color, speed = 1 }) {
  const fishRef = useRef()

  useFrame(({ clock }) => {
    if (fishRef.current) {
      fishRef.current.position.x =
        position[0] + Math.sin(clock.elapsedTime * speed) * 0.7

      fishRef.current.rotation.y =
        Math.sin(clock.elapsedTime * speed) * 0.3
    }
  })

  return (
    <group ref={fishRef} position={position}>
      <mesh>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[-0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.12, 0.3, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  )
}
function Ripple({ position, speed = 1 }) {
  const rippleRef = useRef()

  useFrame(({ clock }) => {
    if (rippleRef.current) {
      const progress = (clock.elapsedTime * speed) % 1

      rippleRef.current.scale.setScalar(0.3 + progress * 1.5)

      rippleRef.current.material.opacity = 1 - progress
    }
  })

  return (
    <mesh
      ref={rippleRef}
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <ringGeometry args={[0.35, 0.42, 48]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.7}
        side={2}
      />
    </mesh>
  )
}
function Bubble({ position, speed = 1 }) {
  const bubbleRef = useRef()

  useFrame(({ clock }) => {
    if (bubbleRef.current) {
      bubbleRef.current.position.y =
        position[1] + ((clock.elapsedTime * speed) % 0.6)

      bubbleRef.current.material.opacity =
        0.8 - ((clock.elapsedTime * speed) % 0.6)
    }
  })

  return (
    <mesh ref={bubbleRef} position={position}>
      <sphereGeometry args={[0.06, 16, 16]} />
      <meshStandardMaterial
        color="#ffffff"
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}
function Pond() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 8, 5]} intensity={2} />

      {/* Pond base */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[3.5, 3.5, 0.4, 64]} />
        <meshStandardMaterial color="#66513b" />
      </mesh>

      {/* Water */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[3.35, 3.35, 0.12, 64]} />
        <meshStandardMaterial
          color="#168aad"
          transparent
          opacity={0.85}
          roughness={0.2}
          metalness={0.2}
        />
      </mesh>

      {/* Pond boundary */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.4, 0.16, 16, 100]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
{/* Water Ripples */}
<Ripple position={[-1, 0.12, 0]} speed={0.8} />
<Ripple position={[1, 0.12, 1]} speed={1.2} />
<Ripple position={[0, 0.12, -1]} speed={1} />
      {/* Fish */}
      <Fish position={[-1, 0.2, 0]} color="#ff9f1c" speed={1} />
      <Fish position={[1, 0.2, 1]} color="#f94144" speed={1.3} />
      <Fish position={[0, 0.2, -1.5]} color="#ffd166" speed={0.8} />
<Fish position={[0, 0.2, -1.5]} color="#ffd166" speed={0.8} />

{/* Aerator Bubbles */}
<Bubble position={[0, 0.4, 2]} speed={1} />
<Bubble position={[0.1, 0.4, 2]} speed={1.3} />
<Bubble position={[-0.1, 0.4, 2]} speed={0.8} />

{/* Aerator */}
<group position={[0, 0.2, 2]}></group>
      {/* Aerator */}
      <group position={[0, 0.2, 2]}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.25, 0.12, 32]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>

        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.2, 16]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
      </group>
    </>
  )
}

export default function Pond3D() {
  return (
    <div style={{
      width: '100%',
      height: '450px',
      background: '#071b2d',
      borderRadius: '16px'
    }}>
      <Canvas camera={{ position: [6, 6, 7], fov: 45 }}>
        <Pond />
        <OrbitControls enableZoom={true} />
      </Canvas>
    </div>
  )
}
