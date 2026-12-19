import { useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, RoundedBox } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

// One set of colors per finish, in the order shown in RoomPreview.
const PALETTES = [
  { floor: '#a67c57', wall: '#efe6d9', accentWall: '#5b4030', sofa: '#ddd0bd', cushion: '#8a6a4a', chair: '#b98a5c', rug: '#e9dfd0', wood: '#5f412c', stone: '#2c2824' },
  { floor: '#c9a882', wall: '#f1ece2', accentWall: '#7f8670', sofa: '#e8e1d3', cushion: '#8d937c', chair: '#8d937c', rug: '#dcd5c2', wood: '#b48c62', stone: '#e6dfd3' },
  { floor: '#5a4031', wall: '#e9ddce', accentWall: '#332a25', sofa: '#cdbba6', cushion: '#a5563a', chair: '#a5563a', rug: '#d8c6ae', wood: '#33261e', stone: '#1f1c1a' },
]

const TARGET = new THREE.Vector3(0, 0.25, 0)
const HOME = { theta: Math.PI / 4, phi: 0.98, radius: 18 }
const ZOOM = { min: 9.5, max: 23 }

const Box = ({ size, color, position, rough = 0.8, metal = 0, radius, rotation, emissive, shadow = true }) => {
  const material = <meshStandardMaterial color={color} roughness={rough} metalness={metal} emissive={emissive ?? '#000000'} emissiveIntensity={emissive ? 1.6 : 0} />
  return radius ? (
    <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation} castShadow={shadow} receiveShadow>{material}</RoundedBox>
  ) : (
    <mesh position={position} rotation={rotation} castShadow={shadow} receiveShadow><boxGeometry args={size} />{material}</mesh>
  )
}

const Cylinder = ({ args, color, position, rough = 0.6, metal = 0, emissive }) => (
  <mesh position={position} castShadow receiveShadow>
    <cylinderGeometry args={args} />
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} emissive={emissive ?? '#000000'} emissiveIntensity={emissive ? 1.4 : 0} />
  </mesh>
)

function Plant({ position, scale = 1 }) {
  const leaves = useMemo(() => Array.from({ length: 13 }, (_, i) => ({ turn: i * 2.4, lean: 0.35 + (i % 4) * 0.2, height: 0.75 + (i % 5) * 0.12 })), [])
  return (
    <group position={position} scale={scale}>
      <Cylinder args={[0.24, 0.18, 0.46, 24]} position={[0, 0.23, 0]} color="#3a332c" />
      {leaves.map((leaf, i) => (
        <group key={i} position={[0, 0.42, 0]} rotation={[0, leaf.turn, 0]}>
          <mesh position={[Math.sin(leaf.lean) * leaf.height * 0.55, leaf.height * 0.75, 0]} rotation={[0, 0, -leaf.lean]} scale={[0.13, leaf.height * 0.55, 0.035]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color={i % 2 ? '#4f6a43' : '#3f5837'} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Label({ position, children }) {
  return (
    <Html position={position} center zIndexRange={[5, 0]} className="pointer-events-none">
      <span className="block rounded-full bg-[#171512]/85 px-3 py-1 text-xs whitespace-nowrap text-[#f7f3ed]">{children}</span>
    </Html>
  )
}

/** Room of 8 by 8 meters, open on the two sides that face the viewer. */
function Room({ p, labels }) {
  const brass = { color: '#c9a56b', metal: 0.75, rough: 0.35 }
  return (
    <group>
      {/* Shell */}
      <Box size={[8.3, 0.3, 8.3]} position={[0, -0.17, 0]} color="#d8cbb9" />
      <Box size={[8, 0.04, 8]} position={[0, 0, 0]} color={p.floor} rough={0.55} />
      {Array.from({ length: 11 }, (_, i) => <Box key={i} size={[8, 0.002, 0.012]} position={[0, 0.021, -3.34 + i * 0.667]} color="#4a3424" shadow={false} />)}

      {/* Back wall, along x */}
      <Box size={[8.15, 3, 0.15]} position={[0, 1.5, -4.07]} color={p.wall} />
      <Box size={[3.5, 2.72, 0.08]} position={[-0.4, 1.4, -3.96]} color={p.accentWall} rough={0.6} />
      {Array.from({ length: 18 }, (_, i) => <Box key={i} size={[0.05, 2.72, 0.06]} position={[-2.05 + i * 0.194, 1.4, -3.9]} color={p.accentWall} rough={0.6} />)}
      <Box size={[3.5, 0.03, 0.05]} position={[-0.4, 2.79, -3.9]} color="#ffe2b0" emissive="#ffc879" shadow={false} />

      {/* Left wall with two tall windows, along z */}
      <Box size={[0.15, 0.35, 8]} position={[-4.07, 2.82, 0]} color={p.wall} />
      {[[-3.45, 1.1], [0.05, 0.7], [3.45, 1.1]].map(([z, w]) => <Box key={z} size={[0.15, 2.65, w]} position={[-4.07, 1.32, z]} color={p.wall} />)}
      {[-1.6, 1.65].map((z) => (
        <group key={z} position={[-4.07, 1.32, z]}>
          <mesh><boxGeometry args={[0.03, 2.65, 2.5]} /><meshStandardMaterial color="#cfe0e6" transparent opacity={0.35} roughness={0.1} emissive="#bfd3da" emissiveIntensity={0.35} /></mesh>
          {[-1.22, 0, 1.22].map((x) => <Box key={x} size={[0.09, 2.65, 0.05]} position={[0, 0, x]} color="#2b2622" />)}
          <Box size={[0.09, 0.05, 2.5]} position={[0, 0.65, 0]} color="#2b2622" />
        </group>
      ))}
      {[-3.02, -0.18, 0.28, 3.05].map((z, i) => <Box key={i} size={[0.1, 2.6, 0.3]} radius={0.04} position={[-3.9, 1.34, z]} color="#e2d6c4" />)}

      {/* Shelves with light */}
      <group position={[2.75, 0, -3.82]}>
        <Box size={[1.9, 2.6, 0.08]} position={[0, 1.32, -0.14]} color={p.wood} />
        {[0.45, 1, 1.55, 2.1].map((y) => (
          <group key={y}>
            <Box size={[1.9, 0.05, 0.36]} position={[0, y, 0.04]} color={p.wood} />
            <Box size={[1.8, 0.02, 0.02]} position={[0, y - 0.04, 0.16]} color="#ffe2b0" emissive="#ffc879" shadow={false} />
          </group>
        ))}
        {[[-0.7, 0.58, 0.2, '#d9c8ae'], [-0.45, 0.6, 0.24, '#8a6a4a'], [0.5, 0.58, 0.2, '#3a332c'], [0.1, 1.14, 0.22, '#c9a56b'], [-0.6, 1.13, 0.2, '#efe6d9'], [0.65, 1.14, 0.22, '#7a5538'], [-0.3, 1.69, 0.22, '#3a332c'], [0.45, 1.68, 0.2, '#d9c8ae'], [-0.6, 2.24, 0.22, '#c9a56b'], [0.3, 2.24, 0.22, '#8a6a4a']].map(([x, y, h, color], i) => (
          i % 3 === 0 ? <Cylinder key={i} args={[0.07, 0.09, h, 18]} position={[x, y, 0.05]} color={color} /> : <Box key={i} size={[0.22, h, 0.18]} position={[x, y, 0.05]} color={color} />
        ))}
      </group>

      {/* Rug, sofa, tables, chairs */}
      <Box size={[4.6, 0.03, 3.5]} position={[-0.4, 0.035, -0.7]} color={p.rug} rough={1} />
      <group position={[-0.4, 0, -2.65]}>
        <Box size={[4, 0.34, 1.05]} radius={0.09} position={[0, 0.3, 0]} color={p.sofa} rough={0.95} />
        <Box size={[4, 0.62, 0.3]} radius={0.11} position={[0, 0.66, -0.42]} color={p.sofa} rough={0.95} />
        {[-1.28, 0, 1.28].map((x) => <Box key={x} size={[1.22, 0.2, 0.86]} radius={0.08} position={[x, 0.52, 0.08]} color={p.sofa} rough={0.95} />)}
        <Box size={[0.26, 0.5, 1.05]} radius={0.1} position={[2, 0.46, 0]} color={p.sofa} rough={0.95} />
        {[[-1.5, '#efe6d9'], [-1.05, p.cushion], [0.95, '#efe6d9'], [1.4, p.cushion]].map(([x, color]) => <Box key={x} size={[0.46, 0.44, 0.16]} radius={0.07} position={[x, 0.82, -0.16]} rotation={[-0.25, 0, 0]} color={color} rough={0.95} />)}
      </group>
      <group position={[-2.45, 0, -1.25]}>
        <Box size={[1.05, 0.34, 1.9]} radius={0.09} position={[0, 0.3, 0.1]} color={p.sofa} rough={0.95} />
        <Box size={[0.3, 0.62, 2.1]} radius={0.11} position={[-0.42, 0.66, 0]} color={p.sofa} rough={0.95} />
        <Box size={[0.86, 0.2, 1.84]} radius={0.08} position={[0.08, 0.52, 0.1]} color={p.sofa} rough={0.95} />
        <Box size={[0.16, 0.44, 0.46]} radius={0.07} position={[-0.15, 0.82, 0.5]} rotation={[0, 0, 0.25]} color={p.cushion} rough={0.95} />
      </group>
      <Cylinder args={[0.72, 0.72, 0.08, 48]} position={[-0.15, 0.4, -0.75]} color={p.stone} rough={0.25} />
      <Cylinder args={[0.3, 0.42, 0.36, 32]} position={[-0.15, 0.2, -0.75]} {...brass} />
      <Cylinder args={[0.42, 0.42, 0.06, 40]} position={[0.7, 0.3, -0.25]} color={p.wood} />
      <Cylinder args={[0.05, 0.05, 0.28, 12]} position={[0.7, 0.15, -0.25]} {...brass} />
      <Cylinder args={[0.07, 0.1, 0.22, 20]} position={[-0.3, 0.55, -0.85]} color="#efe6d9" />
      <Box size={[0.3, 0.05, 0.22]} position={[0.08, 0.465, -0.6]} rotation={[0, 0.4, 0]} color="#8a6a4a" />
      {[[2.2, -1.5, -0.95], [2.2, 0.15, -1.75]].map(([x, z, turn]) => (
        <group key={z} position={[x, 0, z]} rotation={[0, turn, 0]}>
          <Box size={[0.9, 0.2, 0.82]} radius={0.09} position={[0, 0.42, 0]} color={p.chair} rough={0.85} />
          <Box size={[0.9, 0.6, 0.18]} radius={0.08} position={[0, 0.74, -0.36]} rotation={[-0.16, 0, 0]} color={p.chair} rough={0.85} />
          {[-0.42, 0.42].map((s) => <Box key={s} size={[0.12, 0.34, 0.76]} radius={0.05} position={[s, 0.56, 0]} color={p.chair} rough={0.85} />)}
          {[[-0.34, -0.3], [0.34, -0.3], [-0.34, 0.3], [0.34, 0.3]].map(([a, b]) => <Cylinder key={`${a}${b}`} args={[0.025, 0.018, 0.32, 10]} position={[a, 0.16, b]} {...brass} />)}
        </group>
      ))}

      {/* Dining */}
      <group position={[0.9, 0, 2.6]}>
        <Box size={[2.6, 0.07, 1.05]} radius={0.03} position={[0, 0.76, 0]} color={p.wood} rough={0.45} />
        {[-0.85, 0.85].map((x) => <Box key={x} size={[0.12, 0.72, 0.7]} position={[x, 0.37, 0]} color={p.stone} />)}
        {[-0.8, 0, 0.8].flatMap((x) => [[x, -0.85, 0], [x, 0.85, Math.PI]]).map(([x, z, turn]) => (
          <group key={`${x}${z}`} position={[x, 0, z]} rotation={[0, turn, 0]}>
            <Box size={[0.48, 0.08, 0.46]} radius={0.03} position={[0, 0.46, 0]} color={p.sofa} />
            <Box size={[0.48, 0.44, 0.06]} radius={0.03} position={[0, 0.74, -0.22]} color={p.sofa} />
            {[-0.2, 0.2].map((s) => <Box key={s} size={[0.03, 0.44, 0.4]} position={[s, 0.22, 0]} color="#2b2622" />)}
          </group>
        ))}
        <Cylinder args={[0.16, 0.08, 0.12, 24]} position={[0, 0.85, 0]} {...brass} />
      </group>

      {/* Lamps, art, plants */}
      <group position={[-3.4, 0, -3.35]}>
        <Cylinder args={[0.16, 0.18, 0.04, 24]} position={[0, 0.04, 0]} {...brass} />
        <Cylinder args={[0.018, 0.018, 1.6, 10]} position={[0, 0.84, 0]} {...brass} />
        <Cylinder args={[0.18, 0.26, 0.34, 28]} position={[0, 1.75, 0]} color="#fff1d6" emissive="#ffcf8a" />
        <pointLight position={[0, 1.6, 0.3]} intensity={7} distance={4.5} color="#ffd39a" />
      </group>
      <Box size={[1.5, 0.95, 0.05]} position={[-0.4, 1.85, -3.84]} color="#2b2622" />
      <Box size={[1.4, 0.85, 0.05]} position={[-0.4, 1.85, -3.82]} color="#e8dcc9" />
      <Box size={[0.55, 0.5, 0.02]} position={[-0.62, 1.8, -3.79]} color={p.cushion} shadow={false} />
      <mesh position={[-0.15, 1.98, -3.785]}><circleGeometry args={[0.18, 32]} /><meshStandardMaterial color="#c9a56b" /></mesh>
      <pointLight position={[2.6, 1.6, -3.1]} intensity={5} distance={3.5} color="#ffd39a" />
      <Plant position={[-3.4, 0.02, 3.3]} scale={1.35} />
      <Plant position={[3.45, 0.02, -2.5]} scale={0.95} />

      {labels && (
        <>
          <Label position={[-0.6, 1.2, -2.4]}>Modular linen sofa</Label>
          <Label position={[-0.4, 2.75, -3.8]}>Slatted feature wall</Label>
          <Label position={[2.75, 2.45, -3.6]}>Lit shelving</Label>
          <Label position={[-0.1, 0.62, -0.5]}>Stone coffee table</Label>
          <Label position={[2.3, 1.15, -0.6]}>Lounge chairs</Label>
          <Label position={[0.9, 1.1, 2.6]}>Dining for six</Label>
          <Label position={[-4, 2, 1.7]}>Full-height windows</Label>
        </>
      )}
    </group>
  )
}

/** Moves the camera towards a goal set by the buttons. Dragging cancels the goal. */
function CameraRig({ controls }) {
  const { camera, invalidate, size } = useThree()
  const reduced = useReducedMotion()
  const orbit = useRef(null)
  const goal = useRef(null)
  // Narrow frames need more distance to keep the corners in view.
  const fit = Math.max(1, Math.min(1.5, 1.3 / (size.width / size.height)))
  const home = { ...HOME, radius: HOME.radius * fit }

  const place = ({ theta, phi, radius }) => {
    camera.position.setFromSphericalCoords(radius, phi, theta).add(TARGET)
    camera.lookAt(TARGET)
    orbit.current?.update()
  }

  useEffect(() => {
    goal.current = null
    place(home)
    invalidate()
    // Only a change of shape moves the camera back to the start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fit])

  useImperativeHandle(controls, () => {
    const current = () => {
      if (goal.current) return goal.current
      const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(TARGET))
      return { theta: s.theta, phi: s.phi, radius: s.radius }
    }
    const move = (change) => () => {
      const next = change(current())
      next.radius = THREE.MathUtils.clamp(next.radius, ZOOM.min * fit, ZOOM.max * fit)
      goal.current = next
      invalidate()
    }
    return {
      left: move((v) => ({ ...v, theta: v.theta - Math.PI / 8 })),
      right: move((v) => ({ ...v, theta: v.theta + Math.PI / 8 })),
      zoomIn: move((v) => ({ ...v, radius: v.radius * 0.82 })),
      zoomOut: move((v) => ({ ...v, radius: v.radius * 1.22 })),
      reset: move(() => ({ ...home })),
    }
  })

  useFrame((_, delta) => {
    if (!goal.current) return
    const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(TARGET))
    const g = goal.current
    // Take the short way round.
    const turn = THREE.MathUtils.euclideanModulo(g.theta - s.theta + Math.PI, Math.PI * 2) - Math.PI
    const k = reduced ? 1 : 1 - Math.exp(-6 * Math.min(delta, 0.05))
    const done = Math.abs(turn) < 0.002 && Math.abs(g.phi - s.phi) < 0.002 && Math.abs(g.radius - s.radius) < 0.01
    place(done ? g : { theta: s.theta + turn * k, phi: s.phi + (g.phi - s.phi) * k, radius: s.radius + (g.radius - s.radius) * k })
    if (done) goal.current = null
    else invalidate()
  })

  return <OrbitControls ref={orbit} target={TARGET} enablePan={false} enableZoom={false} enableDamping={false} minPolarAngle={0.35} maxPolarAngle={1.42} onStart={() => (goal.current = null)} />
}

export default function RoomScene({ controls, labels, finish }) {
  return (
    <Canvas
      shadows="percentage"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 32, near: 0.5, far: 80 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0 cursor-grab active:cursor-grabbing [&_canvas]:!touch-pan-y"
    >
      <hemisphereLight args={['#fff8ec', '#b59b7e', 1.5]} />
      <directionalLight position={[7, 11, 6]} intensity={2.3} color="#fff0d8" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 1, 30]} />
      </directionalLight>
      <directionalLight position={[-8, 5, 2]} intensity={0.7} color="#e6eef2" />
      <Room p={PALETTES[finish]} labels={labels} />
      <CameraRig controls={controls} />
    </Canvas>
  )
}
