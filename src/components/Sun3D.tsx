import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'

// Componente interno del Sol
function SunMesh() {
  const meshRef = useRef<THREE.Mesh>(null)

  // Carga la textura desde la carpeta public
  const texture = useTexture('/Sol_de_Mayo_Bandera_Argentina.png')

  // Configurar la textura para que se repita o ajuste bien en la esfera
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping

  // Animación de rotación constante
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2 // Velocidad de giro horizontal
    }
  })

  return (
    <mesh ref={meshRef}>
      {/* Esfera 3D: radio 2, con buena definición de malla (64x64) */}
      <sphereGeometry args={[2, 64, 64]} />

      {/* Material estándar con brillo metálico y la textura PNG mapeada */}
      <meshStandardMaterial
        map={texture}
        roughness={0.4}
        metalness={0.3}
        bumpScale={0.05}
      />
    </mesh>
  )
}

// Componente principal contenedor
export default function Sun3D({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full h-full min-h-[350px] ${className}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* Iluminación para darle volumen 3D al sol */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />

        {/* El objeto 3D del Sol */}
        <SunMesh />

        {/* Controles para que el usuario pueda rotarlo libremente con el mouse (opcional) */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  )
}
