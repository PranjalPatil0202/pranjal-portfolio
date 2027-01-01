import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, MeshDistortMaterial } from '@react-three/drei'
import type { ComponentRef } from 'react'
import * as THREE from 'three'

/**
 * The traveling 3D shape. One fixed, transparent canvas sits behind the page content;
 * a glossy blue shape glides between "slots" (see fx/Slot.tsx) as you scroll, taking
 * the size and colour of each one. It fades out where there is no slot in view.
 * Decorative only: aria-hidden, no pointer events, and it stops rendering when hidden.
 */

const FOV = 35
const CAM_Z = 8

interface Target {
  x: number
  y: number
  size: number
  color: THREE.Color
  show: boolean
}

/** The slot closest to the middle of the screen, if any is on screen */
function pickSlot(): HTMLElement | null {
  const H = window.innerHeight
  let best: HTMLElement | null = null
  let bestD = Infinity
  document.querySelectorAll<HTMLElement>('[data-slot]').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.bottom < -H * 0.15 || r.top > H * 1.05) return
    const d = Math.abs(r.top + r.height / 2 - H * 0.5)
    if (d < bestD) {
      bestD = d
      best = el
    }
  })
  return best
}

function readTarget(t: Target) {
  const el = pickSlot()
  if (!el) {
    t.show = false
    return
  }
  const r = el.getBoundingClientRect()
  t.x = r.left + r.width / 2
  t.y = r.top + r.height / 2
  t.size = Math.min(r.width, r.height)
  t.show = !el.hasAttribute('data-slot-hidden')
  const c = el.dataset.slotColor
  if (c) t.color.set(c)
  else t.color.set('#2f6bf0')
}

function Shape({ wrapRef, opacityRef }: { wrapRef: React.RefObject<HTMLDivElement | null>; opacityRef: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null)
  const mat = useRef<ComponentRef<typeof MeshDistortMaterial>>(null)
  const { size: view } = useThree()
  const target = useRef<Target>({ x: 0, y: 0, size: 200, color: new THREE.Color('#2f6bf0'), show: false })
  const first = useRef(true)
  const lastY = useRef(0)
  const speed = useRef(0)

  useFrame(({ pointer, clock }, dt) => {
    const g = group.current
    if (!g) return
    const t = target.current
    readTarget(t)

    // screen px -> world units at z = 0
    const wpp = (2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / view.height
    const tx = (t.x - view.width / 2) * wpp
    const ty = (view.height / 2 - t.y) * wpp
    const ts = (t.size / 2) * wpp

    const k = first.current ? 1 : 1 - Math.exp(-dt * 5)
    first.current = false
    g.position.x += (tx - g.position.x) * k
    g.position.y += (ty - g.position.y) * k
    const s = g.scale.x + (ts - g.scale.x) * k
    g.scale.setScalar(Math.max(0.001, s))

    // Scroll speed makes the surface ripple more
    const sy = window.scrollY
    const v = Math.min(1, Math.abs(sy - lastY.current) / Math.max(1, dt * 2400))
    lastY.current = sy
    speed.current += (v - speed.current) * (1 - Math.exp(-dt * 4))

    // Slow spin that speeds up with scrolling, plus a lean toward the pointer
    g.rotation.y += dt * (0.25 + speed.current * 1.5)
    g.rotation.z += (pointer.x * -0.25 - g.rotation.z) * (1 - Math.exp(-dt * 3))
    g.rotation.x += (-pointer.y * 0.35 + Math.sin(clock.elapsedTime * 0.4) * 0.15 - g.rotation.x) * (1 - Math.exp(-dt * 3))

    if (mat.current) {
      mat.current.color.lerp(t.color, 1 - Math.exp(-dt * 3))
      mat.current.distort = 0.32 + speed.current * 0.25
    }

    const want = t.show ? 1 : 0
    opacityRef.current += (want - opacityRef.current) * (1 - Math.exp(-dt * 6))
    if (Math.abs(want - opacityRef.current) < 0.005) opacityRef.current = want
    if (wrapRef.current) wrapRef.current.style.opacity = String(opacityRef.current)
  })

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1, 40]} />
        <MeshDistortMaterial
          ref={mat}
          color="#2f6bf0"
          roughness={0.08}
          metalness={0.35}
          envMapIntensity={1.4}
          clearcoat={1}
          clearcoatRoughness={0.15}
          distort={0.32}
          speed={1.8}
        />
      </mesh>
    </group>
  )
}

export default function Companion() {
  const wrap = useRef<HTMLDivElement>(null)
  const opacity = useRef(0)
  const [running, setRunning] = useState(false)

  // Cheap check outside WebGL: render only while a visible slot is on screen
  // (or while the shape is still fading out).
  useEffect(() => {
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (now - last < 150) return
      last = now
      const el = pickSlot()
      const want = !!el && !el.hasAttribute('data-slot-hidden')
      setRunning((r) => (want ? true : r && opacity.current > 0.005 ? true : false))
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Hide the CSS stand-in spheres once the 3D shape is live
  useEffect(() => {
    document.documentElement.classList.add('companion-live')
    return () => document.documentElement.classList.remove('companion-live')
  }, [])

  const small = typeof window !== 'undefined' && window.innerWidth < 640

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]" style={{ opacity: 0 }}>
      <Canvas
        dpr={small ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, CAM_Z], fov: FOV }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        frameloop={running ? 'always' : 'never'}
        // Listen for the pointer on the whole page, and never block clicks on the content below
        eventSource={document.body}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.35} />
        <hemisphereLight args={['#ffffff', '#1e3a8a', 0.8]} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} />
        <pointLight position={[-4, -2, 2]} intensity={30} color="#06b6d4" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#bae6fd" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="ring" intensity={2} color="#93c5fd" position={[4, 1, 2]} scale={2} />
        </Environment>
        <Shape wrapRef={wrap} opacityRef={opacity} />
      </Canvas>
    </div>
  )
}
