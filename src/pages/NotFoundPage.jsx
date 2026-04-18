import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

function NotFoundPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-6xl font-bold text-main mb-4">404</h1>
      <p className="text-muted mb-6">{t.notFoundTitle}</p>
      <Link
        to="/"
        className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
      >
        {t.backHome || 'Kembali ke Beranda'}
      </Link>
    </main>
  );
}

export default NotFoundPage;