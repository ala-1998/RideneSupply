export default function Background() {
  return (
    <div aria-hidden="true" className="background-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="background-orb background-orb-brown" />
      <div className="background-orb background-orb-taupe" />
      <div className="background-orb background-orb-gray" />
      <div className="background-mist" />
      <div className="background-noise" />
    </div>
  );
}
