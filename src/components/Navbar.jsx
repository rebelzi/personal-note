import { Link } from 'react-router-dom';
import {
  FaGlobe,
  FaMoon,
  FaSun,
  FaPlus,
  FaSignOutAlt,
} from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

function Navbar() {
  const { authedUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  function onLogout() {
    logout();
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-app bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-app bg-white shadow-sm">
            <div className="absolute right-1 top-1 h-2.5 w-2.5 rounded-sm bg-indigo-500" />
            <div className="flex h-7 w-7 flex-col justify-center gap-1">
              <span className="block h-0.5 w-full rounded-full bg-gray-800" />
              <span className="block h-0.5 w-4/5 rounded-full bg-gray-800" />
              <span className="block h-0.5 w-2/3 rounded-full bg-gray-800" />
            </div>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-main">Personal Note</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleLanguage}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-app bg-surface text-main transition hover:bg-black/5"
            aria-label={t.navLanguage}
            title={t.navLanguage}
          >
            <FaGlobe className="text-sm" />
          </button>

          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-app bg-surface text-main transition hover:bg-black/5"
            aria-label={t.navTheme}
            title={t.navTheme}
          >
            {theme === 'light' ? <FaMoon className="text-sm" /> : <FaSun className="text-sm" />}
          </button>

          <Link
            to="/archives"
            className="hidden rounded-xl px-3 py-2 text-sm font-medium text-muted transition hover:bg-black/5 hover:text-main sm:inline-flex"
          >
            {t.navArchive}
          </Link>

          <Link
            to="/notes/new"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-500"
          >
            <FaPlus className="text-xs" />
            <span className="hidden sm:inline">{t.navCreate}</span>
          </Link>

          <span className="hidden text-sm text-muted md:inline">
            {authedUser?.name || 'User'}
          </span>

          <button
            onClick={onLogout}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-app bg-surface text-red-500 transition hover:bg-red-500 hover:text-white"
            aria-label={t.navLogout}
            title={t.navLogout}
          >
            <FaSignOutAlt className="text-sm" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;