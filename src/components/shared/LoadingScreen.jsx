export default function LoadingScreen({ visible }) {
  return (
    <div className={`loading-screen ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <div className="loading-screen__content">
        <div className="brand-badge brand-badge--large">
          <span className="brand-badge__cube" />
          <span className="brand-badge__text">AWS Static Deployment</span>
        </div>
        <p className="loading-screen__label">Provisioning the cloud showcase experience</p>
        <div className="loading-screen__bar">
          <span className="loading-screen__bar-fill" />
        </div>
      </div>
    </div>
  );
}
