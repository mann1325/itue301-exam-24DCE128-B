import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function RotatingBox({ reducedMotion }) {
  const meshRef = useRef()

  useFrame((_, delta) => {
    if (!reducedMotion && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.6
    }
  })

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.6, 1.6, 1.6]} />
      <meshStandardMaterial color="#8B6914" />
    </mesh>
  )
}

function Scene({ reducedMotion }) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1} />
      <RotatingBox reducedMotion={reducedMotion} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  )
}

export default function ParcelScene() {
  const [webglSupported, setWebglSupported] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      if (!ctx) setWebglSupported(false)
    } catch {
      setWebglSupported(false)
    }

    // Check prefers-reduced-motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  if (!webglSupported) return null

  return (
    <Canvas
      style={{ width: 300, height: 300 }}
      camera={{ position: [0, 0, 3.5], fov: 45 }}
      gl={{ antialias: true }}
    >
      <Scene reducedMotion={reducedMotion} />
    </Canvas>
  )
}
