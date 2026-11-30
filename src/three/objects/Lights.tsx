/** A few well-placed lights: cyan key accents, cool white fill, no shadows. */
export function Lights() {
  return (
    <>
      <ambientLight intensity={0.42} color="#7C8CA6" />
      <hemisphereLight args={['#17324A', '#04060A', 0.55]} />
      <directionalLight
        position={[10, 18, 12]}
        intensity={1.15}
        color="#EAF6FF"
      />
      <directionalLight
        position={[-12, 8, -40]}
        intensity={0.5}
        color="#5C7A9A"
      />
      <pointLight
        position={[1.5, 5, 2]}
        intensity={55}
        distance={34}
        decay={2}
        color="#00D4FF"
      />
      <pointLight
        position={[3.5, 4, -26]}
        intensity={45}
        distance={30}
        decay={2}
        color="#00D4FF"
      />
      <pointLight
        position={[3, 5, -48]}
        intensity={60}
        distance={40}
        decay={2}
        color="#3FE0FF"
      />
      <pointLight
        position={[3.5, 4, -95]}
        intensity={42}
        distance={32}
        decay={2}
        color="#00D4FF"
      />
      <pointLight
        position={[3, 6, -130]}
        intensity={40}
        distance={34}
        decay={2}
        color="#BBD4E6"
      />
      <pointLight
        position={[0, 4, -166]}
        intensity={70}
        distance={46}
        decay={2}
        color="#00D4FF"
      />
    </>
  )
}
