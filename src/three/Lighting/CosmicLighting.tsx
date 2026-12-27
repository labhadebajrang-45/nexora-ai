export function CosmicLighting() {
  return (
    <>
      <ambientLight intensity={0.32} color="#b8d4ff" />
      <pointLight position={[0, 0, 0]} intensity={3.2} distance={90} color="#00f0ff" />
      <pointLight position={[28, 18, 22]} intensity={1.8} distance={120} color="#8b5cf6" />
      <pointLight position={[-30, -14, -18]} intensity={1.4} distance={110} color="#3b82f6" />
      <directionalLight position={[12, 24, 16]} intensity={0.85} color="#e2f1ff" />
    </>
  );
}
