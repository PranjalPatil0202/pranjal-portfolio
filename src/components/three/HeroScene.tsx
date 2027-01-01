import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, MeshDistortMaterial, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'

/**
 * Hero 3D scene: a glossy blue "core" inside a slowly turning network shell
 * (points on a sphere joined to their nearest neighbours), plus two small
 * floating shapes. It leans toward the pointer.
 * Purely decorative: aria-hidden, paused when off-screen, static under reduced motion.
 */

function fibonacciSphere(count: number, radius: number) {
  const pts: THREE.Vector3[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = golden * i
    pts.push(new THREE.Vector3(Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius))
  }
  return pts
}

function Network({ count, radius }: { count: number; radius: number }) {
  const ref = useRef<THREE.Group>(null)
  const { points, lines } = useMemo(() => {
    const pts = fibonacciSphere(count, radius)
    const pos = new Float32Array(pts.length * 3)
    pts.forEach((p, i) => p.toArray(pos, i * 3))
    const seg: number[] = []
    const maxD = radius * 0.42
    for (let i = 0; i < pts.length; i++) {
      let links = 0
      for (let j = i + 1; j < pts.length && links < 3; j++) {
        if (pts[i].distanceTo(pts[j]) < maxD) {
          seg.push(...pts[i].toArray(), ...pts[j].toArray())
          links++
        }
      }
    }
    const pg = new THREE.BufferGeometry()
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const lg = new THREE.BufferGeometry()
    lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(seg), 3))
    return { points: pg, lines: lg }
  }, [count, radius])

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.08
  })

  return (
    <group ref={ref} rotation={[0.35, 0, 0.15]}>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.28} />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color="#2563eb" size={0.055} sizeAttenuation transparent opacity={0.9} />
      </points>
    </group>
  )
}

function Rig({ children, progress }: { children: ReactNode; progress?: MotionValue<number> }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ pointer }, dt) => {
    const g = ref.current
    if (!g) return
    const p = progress?.get() ?? 0
    const k = 1 - Math.exp(-dt * 3)
    // Pointer lean, plus a spin and zoom driven by scrolling out of the hero
    g.rotation.y += (pointer.x * 0.45 + p * Math.PI * 1.2 - g.rotation.y) * k
    g.rotation.x += (-pointer.y * 0.3 + p * 0.5 - g.rotation.x) * k
    const sc = 1 + p * 0.55
    g.scale.setScalar(g.scale.x + (sc - g.scale.x) * k)
  })
  return <group ref={ref}>{children}</group>
}

export default function HeroScene({ reduced, progress }: { reduced: boolean; progress?: MotionValue<number> }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [small] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640)
  // Drops resolution on slow machines, raises it again when there is headroom
  const [dpr, setDpr] = useState(1.5)

  // Stop rendering when the hero scrolls out of view
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 7.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
        // Listen for the pointer on the whole page, and never block clicks on the content below
        eventSource={document.body}
        style={{ pointerEvents: 'none' }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} flipflops={3} onFallback={() => setDpr(1)} />
        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#ffffff', '#1e3a8a', 0.8]} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <pointLight position={[-4, -2, 2]} intensity={30} color="#06b6d4" />
        {/* Studio reflections built locally (no HDR download) */}
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#bae6fd" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="ring" intensity={2} color="#93c5fd" position={[4, 1, 2]} scale={2} />
        </Environment>
        <Rig progress={reduced ? undefined : progress}>
          <group position={[1.5, 2.0, -0.6]} scale={0.62}>
          <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.4} floatIntensity={0.8}>
            <mesh>
              <icosahedronGeometry args={[1.25, small ? 24 : 48]} />
              <MeshDistortMaterial
                color="#2f6bf0"
                roughness={0.08}
                metalness={0.35}
                envMapIntensity={1.4}
                clearcoat={1}
                clearcoatRoughness={0.15}
                distort={0.38}
                speed={reduced ? 0 : 1.8}
              />
            </mesh>
          </Float>
          </group>
          <Network count={small ? 90 : 160} radius={2.2} />
          <Float speed={reduced ? 0 : 2.2} floatIntensity={1.4}>
            <mesh position={[1.55, -1.75, 0.6]} rotation={[0.6, 0.3, 0]}>
              <torusGeometry args={[0.26, 0.09, 24, 64]} />
              <meshStandardMaterial color="#06b6d4" roughness={0.25} metalness={0.2} />
            </mesh>
          </Float>
          <Float speed={reduced ? 0 : 1.8} floatIntensity={1.2}>
            <mesh position={[-1.7, 1.75, 0.3]} rotation={[0.4, 0.8, 0]}>
              <boxGeometry args={[0.38, 0.38, 0.38]} />
              <meshStandardMaterial color="#93c5fd" roughness={0.3} metalness={0.1} />
            </mesh>
          </Float>
        </Rig>
      </Canvas>
    </div>
  )
}
