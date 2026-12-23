
import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

const feedingTimes = ['08:00', '17:00']

const fishDetails = {
  Rohu: {
    emoji: '🐟',
    temperature: '25–32°C',
    ph: '7.0–8.5',
    oxygen: 'Above 5 mg/L',
    food: 'Rice bran, oil cake and pellets',
    growth: '8–12 months',
    diseases: 'Ulcers and parasitic infections',
    prevention: 'Clean water and avoid overcrowding',
    pond: 'Freshwater pond with good circulation'
  },
  Catla: {
    emoji: '🐠',
    temperature: '25–32°C',
    ph: '7.0–8.5',
    oxygen: 'Above 5 mg/L',
    food: 'Plankton and supplementary pellets',
    growth: '8–12 months',
    diseases: 'Fin rot and parasitic infections',
    prevention: 'Maintain good water quality',
    pond: 'Freshwater pond with plankton'
  },
  Mrigal: {
    emoji: '🐟',
    temperature: '25–32°C',
    ph: '7.0–8.5',
    oxygen: 'Above 5 mg/L',
    food: 'Organic matter and supplementary pellets',
    growth: '8–12 months',
    diseases: 'Ulcers and gill infections',
    prevention: 'Maintain pond hygiene',
    pond: 'Freshwater pond with suitable bottom area'
  },
  Tilapia: {
    emoji: '🐠',
    temperature: '25–30°C',
    ph: '6.5–8.5',
    oxygen: 'Above 4–5 mg/L',
    food: 'Algae, plant matter and pellets',
    growth: '5–8 months',
    diseases: 'Streptococcosis and parasites',
    prevention: 'Avoid overcrowding',
    pond: 'Warm freshwater pond with aeration'
  },
  Goldfish: {
    emoji: '🐠',
    temperature: '18–24°C',
    ph: '7.0–8.0',
    oxygen: 'Above 5 mg/L',
    food: 'Goldfish pellets, flakes and vegetables',
    growth: 'Varies by variety',
    diseases: 'Ich and fin rot',
    prevention: 'Clean water and quarantine new fish',
    pond: 'Clean, filtered freshwater pond'
  },
  Guppy: {
    emoji: '🐟',
    temperature: '22–28°C',
    ph: '6.8–7.8',
    oxygen: 'Above 5 mg/L',
    food: 'Small pellets, flakes and live food',
    growth: '3–6 months to maturity',
    diseases: 'Fin rot and ich',
    prevention: 'Maintain clean water',
    pond: 'Warm, planted freshwater environment'
  }
}

function Fish({ name, position, color, speed, onSelect }) {
  const fishRef = useRef()

  useFrame(({ clock }) => {
    if (fishRef.current) {
      fishRef.current.position.x =
        position[0] + Math.sin(clock.elapsedTime * speed) * 0.65

      fishRef.current.position.z =
        position[2] + Math.cos(clock.elapsedTime * speed) * 0.25

      fishRef.current.rotation.y =
        Math.cos(clock.elapsedTime * speed) > 0 ? 0 : Math.PI
    }
  })

  return (
    <group
      ref={fishRef}
      position={position}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(name)
      }}
    >
      <mesh scale={[0.38, 0.19, 0.16]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[-0.38, 0, 0]}>
        <coneGeometry args={[0.16, 0.3, 3]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <mesh position={[0.24, 0.06, 0.13]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="black" />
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
        color="white"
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
      const progress = (clock.elapsedTime * speed) % 0.6
      bubbleRef.current.position.y = position[1] + progress
      bubbleRef.current.material.opacity = 0.8 - progress
    }
  })

  return (
    <mesh ref={bubbleRef} position={position}>
      <sphereGeometry args={[0.06, 16, 16]} />
      <meshStandardMaterial
        color="white"
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

function Pond({ onSelect }) {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 8, 5]} intensity={2} />

      {/* Pond Base */}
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

      {/* Pond Boundary */}
      <mesh
        position={[0, 0.1, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[3.4, 0.16, 16, 100]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      {/* Water Ripples */}
      <Ripple position={[-1, 0.12, 0]} speed={0.8} />
      <Ripple position={[1, 0.12, 1]} speed={1.2} />
      <Ripple position={[0, 0.12, -1]} speed={1} />

      {/* Six Fish */}
      <Fish name="Rohu" position={[-1.8, 0.25, 0]} color="#d6b27c" speed={0.8} onSelect={onSelect} />
      <Fish name="Catla" position={[1.8, 0.25, 0.5]} color="#a9b7bd" speed={1.1} onSelect={onSelect} />
      <Fish name="Mrigal" position={[0, 0.25, -1.8]} color="#8c9b85" speed={0.9} onSelect={onSelect} />
      <Fish name="Tilapia" position={[-1.7, 0.25, 1.5]} color="#64748b" speed={1.2} onSelect={onSelect} />
      <Fish name="Goldfish" position={[1.5, 0.25, -1.5]} color="#ff9f1c" speed={1.3} onSelect={onSelect} />
      <Fish name="Guppy" position={[0, 0.25, 1.8]} color="#ec4899" speed={1.5} onSelect={onSelect} />

      {/* Aerator Bubbles */}
      <Bubble position={[0, 0.4, 2]} speed={1} />
      <Bubble position={[0.1, 0.4, 2]} speed={1.3} />
      <Bubble position={[-0.1, 0.4, 2]} speed={0.8} />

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
  const [selectedFish, setSelectedFish] = useState(null)
  const [history, setHistory] = useState([])
  const [completedFeeds, setCompletedFeeds] = useState([])
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const today = currentTime.toDateString()

  const nowMinutes =
    currentTime.getHours() * 60 + currentTime.getMinutes()

  const getSlotId = (fish, time) =>
    `${today}-${fish}-${time}`

  const feedGiven = (fish, time) =>
    completedFeeds.includes(getSlotId(fish, time))

  const isMissed = (fish, time) => {
    const [hour, minute] = time.split(':').map(Number)
    const slotMinutes = hour * 60 + minute

    return (
      nowMinutes > slotMinutes + 30 &&
      !feedGiven(fish, time)
    )
  }

  const getNextFeeding = () => {
    const next = feedingTimes.find(time => {
      const [hour, minute] = time.split(':').map(Number)
      return hour * 60 + minute > nowMinutes
    })

    return next || '08:00 (Tomorrow)'
  }

  const nextFeeding = getNextFeeding()

  const getCountdown = () => {
    const target = new Date(currentTime)

    if (nextFeeding.includes('Tomorrow')) {
      target.setDate(target.getDate() + 1)
      target.setHours(8, 0, 0, 0)
    } else {
      const [hour, minute] = nextFeeding.split(':').map(Number)
      target.setHours(hour, minute, 0, 0)
    }

    const diff = Math.max(0, target - currentTime)

    const hours = Math.floor(diff / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)

    return `${hours}h ${minutes}m ${seconds}s`
  }

  const feedFish = (time) => {
    const slotId = getSlotId(selectedFish, time)

    if (completedFeeds.includes(slotId)) return

    setCompletedFeeds(previous => [...previous, slotId])

    setHistory(previous => [
      {
        fish: selectedFish,
        time: new Date().toLocaleString(),
        slot: time,
        status: 'Completed'
      },
      ...previous
    ])
  }

  const details = selectedFish
    ? fishDetails[selectedFish]
    : null

  return (
    <div style={{
      width: '100%',
      height: '450px',
      background: '#071b2d',
      borderRadius: '16px',
      position: 'relative',
      overflow: 'hidden'
    }}>

      <Canvas camera={{ position: [6, 6, 7], fov: 45 }}>
        <Pond onSelect={setSelectedFish} />
        <OrbitControls enableZoom={true} />
      </Canvas>

      {/* Fish Details Popup */}
      {details && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          width: 'min(350px, 94%)',
          height: '430px',
          overflowY: 'auto',
          background: '#ffffff',
          color: '#172554',
          borderRadius: '14px',
          padding: '15px',
          boxShadow: '0 5px 25px rgba(0,0,0,0.4)',
          zIndex: 10
        }}>

          <button
            onClick={() => setSelectedFish(null)}
            style={{
              float: 'right',
              border: 'none',
              background: '#e2e8f0',
              borderRadius: '6px',
              padding: '6px 10px',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>

          <div style={{
            fontSize: '38px',
            textAlign: 'center'
          }}>
            {details.emoji}
          </div>

          <h2 style={{
            color: '#0369a1',
            margin: '5px 0'
          }}>
            {selectedFish}
          </h2>

          <h3>🐟 Fish Information</h3>

          {[
            ['Ideal Temperature', details.temperature],
            ['Required pH', details.ph],
            ['Dissolved Oxygen', details.oxygen],
            ['Food Type', details.food],
            ['Growth Period', details.growth],
            ['Common Diseases', details.diseases],
            ['Disease Prevention', details.prevention],
            ['Suitable Pond', details.pond]
          ].map(([label, value]) => (
            <div key={label} style={{
              padding: '7px 0',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <strong style={{ fontSize: '13px' }}>
                {label}
              </strong>

              <p style={{
                margin: '3px 0',
                fontSize: '13px'
              }}>
                {value}
              </p>
            </div>
          ))}

          {/* Feeding Management */}
          <h3>⏰ Smart Feeding Management</h3>

          <div style={{
            background: '#e0f2fe',
            padding: '12px',
            borderRadius: '10px'
          }}>
            <strong>Next Feeding In</strong>

            <h2 style={{
              color: '#0369a1',
              margin: '5px 0'
            }}>
              {getCountdown()}
            </h2>

            <p style={{ fontSize: '13px' }}>
              Morning: 8:00 AM | Evening: 5:00 PM
            </p>
          </div>

          {/* Feeding Status */}
          <h3>📅 Today's Feeding Status</h3>

          {feedingTimes.map(time => {
            const missed = isMissed(selectedFish, time)
            const completed = feedGiven(selectedFish, time)

            return (
              <div key={time} style={{
                padding: '12px',
                marginTop: '8px',
                borderRadius: '9px',
                background: completed
                  ? '#dcfce7'
                  : missed
                  ? '#fee2e2'
                  : '#f1f5f9'
              }}>

                <strong>
                  {time === '08:00' ? 'Morning' : 'Evening'} Feeding – {time}
                </strong>

                <p style={{
                  margin: '5px 0',
                  fontSize: '13px'
                }}>
                  {completed
                    ? '✓ Feeding Completed'
                    : missed
                    ? '⚠ Missed Feeding'
                    : 'Waiting for feeding time'}
                </p>

                {!completed && !missed && (
                  <button
                    onClick={() => feedFish(time)}
                    style={{
                      padding: '8px 12px',
                      background: '#16a34a',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    ✓ Feed Given
                  </button>
                )}

              </div>
            )
          })}

          {/* Feeding History */}
          <h3>📋 Feeding History</h3>

          {history.filter(
            item => item.fish === selectedFish
          ).length === 0 ? (
            <p style={{
              fontSize: '13px',
              color: '#64748b'
            }}>
              No feeding records yet.
            </p>
          ) : (
            history
              .filter(item => item.fish === selectedFish)
              .map((item, index) => (
                <div key={index} style={{
                  padding: '8px',
                  marginTop: '5px',
                  background: '#f1f5f9',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}>
                  ✓ {item.time} – {item.slot} – {item.status}
                </div>
              ))
          )}

          {/* Feeding Suggestion */}
          <div style={{
            marginTop: '12px',
            padding: '10px',
            background: '#fff7ed',
            borderRadius: '8px'
          }}>
            <strong>💡 Smart Feeding Suggestion</strong>

            <p style={{ fontSize: '12px' }}>
              Check water quality and fish activity before feeding.
              Avoid overfeeding and remove uneaten food.
            </p>
          </div>

        </div>
      )}

    </div>
  )
}
