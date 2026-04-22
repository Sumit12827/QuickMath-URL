export default function GradientOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="gradient-orb gradient-orb--orange"
        style={{ top: '10%', left: '15%' }}
      />
      <div
        className="gradient-orb gradient-orb--purple"
        style={{ top: '30%', right: '10%' }}
      />
      <div
        className="gradient-orb gradient-orb--blue"
        style={{ bottom: '20%', left: '40%' }}
      />
      <div
        className="gradient-orb gradient-orb--pink"
        style={{ top: '50%', right: '30%' }}
      />
    </div>
  )
}
