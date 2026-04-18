import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

function NoteSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { language } = useLanguage();
  const t = translations[language];

  const keyword = searchParams.get('keyword') || '';

  function handleChange(e) {
    const value = e.target.value;
    setSearchParams(value ? { keyword: value } : {});
  }

  return (
    <input
      type="search"
      value={keyword}
      onChange={handleChange}
      placeholder={t.searchPlaceholder}
      className="w-full mb-6 rounded-lg border border-app bg-surface px-4 py-2 text-main placeholder:text-muted"
    />
  );
}

export default NoteSearch;