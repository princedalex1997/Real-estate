export default function Room({ position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[4, 2.5, 4]} />
      <meshStandardMaterial color="#cccccc" />
    </mesh>
  )
}