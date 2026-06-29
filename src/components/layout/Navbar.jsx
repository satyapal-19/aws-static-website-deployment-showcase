import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ThemeToggle from "../shared/ThemeToggle";
import Icon from "../shared/Icon";

export default function Navbar({ items, onNavigate, theme, onToggleTheme }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 18);
      setHidden(currentScroll > lastScroll && currentScroll > 160);
      lastScroll = currentScroll;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleBrandClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className={`site-header ${hidden ? "is-hidden" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="navbar shell" aria-label="Primary">
        <button type="button" className="brand-badge" onClick={handleBrandClick} aria-label="Go to homepage">
          <span className="brand-badge__cube" />
          <span className="brand-badge__text">AWS Static Deployment</span>
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-links__item"
              onClick={() => {
                item.onClick();
                setMenuOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button type="button" className="button button--ghost" onClick={() => onNavigate("architecture")}>
            View Architecture
          </button>
          <button type="button" className="button" onClick={() => onNavigate("contact")}>
            Contact
          </button>
          <button
            type="button"
            className="nav-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((currentState) => !currentState)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="nav-menu-button__icon" />
          </button>
        </div>
      </nav>
    </header>
  );
}
