import { APP_NAME, LABELS } from "../constants/appConstants";

function Header({ onAddClick, isDark, onToggleTheme }) {
  return (
    <header className="header">
      <h1 className="header-title">{APP_NAME}</h1>

      <div className="header-actions">
        <button className="btn btn-outline" onClick={onToggleTheme}>
          {isDark ? LABELS.lightMode : LABELS.darkMode}
        </button>
        <button className="btn btn-primary" onClick={onAddClick}>
          {LABELS.addTask}
        </button>
      </div>
    </header>
  );
}

export default Header;