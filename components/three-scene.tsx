"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Text3D, Float, Sparkles, Environment, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"

function AnimatedLogo() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3

      if (hovered) {
        meshRef.current.scale.setScalar(1.2)
      } else {
        meshRef.current.scale.setScalar(1)
      }
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <Text3D
        ref={meshRef}
        font="/fonts/helvetiker_bold.typeface.json"
        size={0.8}
        height={0.2}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.02}
        bevelOffset={0}
        bevelSegments={5}
        position={[-2, 2, -4]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      >
        TECHFEST
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </Text3D>
    </Float>
  )
}

function CosmicParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 2000

  const positions = new Float32Array(particleCount * 3)
  const colors = new Float32Array(particleCount * 3)

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30
    positions[i * 3 + 1] = (Math.random() - 0.5) * 30
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30

    const colorChoices = [
      new THREE.Color(0.39, 0.4, 0.95), // Nebula Purple
      new THREE.Color(0.02, 0.71, 0.83), // Plasma Cyan
      new THREE.Color(0.06, 0.73, 0.51), // Quantum Green
      new THREE.Color(0.96, 0.62, 0.07), // Solar Gold
    ]
    const color = colorChoices[Math.floor(Math.random() * colorChoices.length)]
    colors[i * 3] = color.r
    colors[i * 3 + 1] = color.g
    colors[i * 3 + 2] = color.b
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.9} />
    </points>
  )
}

function CosmicStage() {
  const stageRef = useRef<THREE.Group>(null)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (stageRef.current) {
      stageRef.current.rotation.y += 0.003
      stageRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      if (clicked) {
        stageRef.current.scale.setScalar(1.3)
      } else {
        stageRef.current.scale.setScalar(1)
      }
    }
  })

  return (
    <group
      ref={stageRef}
      position={[3, -2, -6]}
      onClick={() => {
        setClicked(!clicked)
        setTimeout(() => (window.location.href = "/events"), 500)
      }}
      onPointerEnter={() => (document.body.style.cursor = "pointer")}
      onPointerLeave={() => (document.body.style.cursor = "auto")}
    >
      {/* Cosmic Platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.15, 32]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Quantum Pillars */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 3) * 1.2, 0.8, Math.sin((i * Math.PI) / 3) * 1.2]}>
          <cylinderGeometry args={[0.08, 0.08, 1.6]} />
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.4} />
        </mesh>
      ))}

      <Sparkles count={100} scale={3} size={2} speed={0.3} />
    </group>
  )
}

function CosmicCameraController() {
  const { camera } = useThree()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    camera.position.x = Math.sin(t * 0.05) * 1
    camera.position.z = Math.cos(t * 0.05) * 6 + 8
    camera.position.y = Math.sin(t * 0.03) * 0.5 + 2
    camera.lookAt(0, 0, 0)
  })

  return null
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 w-full h-full opacity-60">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <PerspectiveCamera makeDefault position={[0, 2, 10]} />
        <CosmicCameraController />

        {/* Enhanced Cosmic Lighting */}
        <ambientLight intensity={0.2} color="#1e293b" />
        <pointLight position={[8, 8, 8]} intensity={1.2} color="#06b6d4" />
        <pointLight position={[-8, -8, -8]} intensity={0.8} color="#6366f1" />
        <pointLight position={[0, 10, 0]} intensity={0.6} color="#10b981" />
        <spotLight position={[0, 15, 0]} angle={0.4} penumbra={1} intensity={1.5} color="#f59e0b" castShadow />

        {/* 3D Elements */}
        <AnimatedLogo />
        <CosmicStage />
        <CosmicParticleField />

        {/* Environment */}
        <Environment preset="night" />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={0.2}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  )
}
