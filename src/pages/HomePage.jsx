import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NoteSearch from '../components/NoteSearch';
import NoteList from '../components/NoteList';
import NoteListSkeleton from '../components/NoteListSkeleton';
import { getActiveNotes } from '../api';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

function HomePage() {
  const { language } = useLanguage();
  const t = translations[language];

  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadNotes() {
      setLoading(true);
      setError('');
      try {
        const data = await getActiveNotes();
        setNotes(data);
      } catch (err) {
        setError(err.message || 'Gagal memuat catatan');
      } finally {
        setLoading(false);
      }
    }

    loadNotes();
  }, []);

  const filteredNotes = useMemo(
    () => notes.filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase())),
    [notes, keyword]
  );

  return (
    <main className="max-w-5xl mx-auto px-6 py-8">
      <h2 className="text-lg font-semibold text-main mb-4">{t.homeTitle}</h2>
      <NoteSearch />

      {loading && <NoteListSkeleton count={6} />}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && (
        <NoteList notes={filteredNotes} emptyMessage={t.emptyNotes} />
      )}
    </main>
  );
}

export default HomePage;