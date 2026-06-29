import Icon from "./Icon";

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={`Activate ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span className="theme-toggle__track" />
      <Icon name={theme === "dark" ? "sun" : "moon"} className="theme-toggle__icon" />
    </button>
  );
}
