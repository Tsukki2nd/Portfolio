import NetworkBackground from "./NetworkBackground";

// Fixed layer behind the whole site: drifting glow orbs plus the moving network.
export default function PageBackground() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="orb orb-a" data-parallax="-0.14">
        <span />
      </div>
      <div className="orb orb-b" data-parallax="-0.24">
        <span />
      </div>
      <div className="orb orb-c" data-parallax="-0.06">
        <span />
      </div>
      <NetworkBackground />
    </div>
  );
}
