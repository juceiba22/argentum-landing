import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'

// Componente de estrellas para simular el espacio profundo
function Stars() {
  const starsRef = useRef<THREE.Points>(null)

  // Generamos 800 partículas aleatorias en el espacio 3D
  const [positions] = useMemo(() => {
    const count = 800
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      // Distribuye las estrellas en un radio amplio alrededor de la escena
      pos[i] = (Math.random() - 0.5) * 30
    }
    return [pos]
  }, [])

  // Hacemos que las estrellas giren muy lentamente para dar sensación de profundidad y movimiento espacial
  useFrame((_, delta) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.02
      starsRef.current.rotation.x += delta * 0.01
    }
  })

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffffff"
        transparent={true}
        opacity={0.8}
        sizeAttenuation={true}
      />
    </points>
  )
}

function SunMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  // Tu textura PNG original
  const texture = useTexture('/Sol_de_Mayo_Bandera_Argentina.png')
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial
        map={texture}
        roughness={0.4}
        metalness={0.3}
      />
    </mesh>
  )
}

export default function Sun3D({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-full min-h-[350px] ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* Iluminación general equilibrada */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        {/* Capa de estrellas del espacio profundo */}
        <Stars />

        {/* El objeto central */}
        <SunMesh />

        {/* Controles de órbita */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  )
}
