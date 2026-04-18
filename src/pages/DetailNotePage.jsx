import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import parser from 'html-react-parser';
import DetailNoteSkeleton from '../components/DetailNoteSkeleton';
import { getNote, deleteNote, archiveNote, unarchiveNote } from '../api';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

function DetailNotePage() {
  const { language } = useLanguage();
  const t = translations[language];
  const { id } = useParams();
  const navigate = useNavigate();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    async function loadDetail() {
      setLoading(true);
      setError('');
      try {
        const data = await getNote(id);
        setNote(data);
      } catch (err) {
        setError(err.message || 'Gagal memuat detail catatan');
      } finally {
        setLoading(false);
      }
    }

    loadDetail();
  }, [id]);

  async function handleDelete() {
    setActionLoading(true);
    try {
      await deleteNote(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Gagal menghapus catatan');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleArchive() {
    setActionLoading(true);
    try {
      await archiveNote(id);
      navigate('/archives');
    } catch (err) {
      setError(err.message || 'Gagal mengarsipkan catatan');
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUnarchive() {
    setActionLoading(true);
    try {
      await unarchiveNote(id);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Gagal membatalkan arsip');
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <DetailNoteSkeleton />;

  if (error && !note) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-8">
        <p className="text-red-500">{error}</p>
      </main>
    );
  }

  if (!note) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-8">
        <p className="text-muted">{t.noteNotFound}</p>
      </main>
    );
  }

  const formattedDate = new Date(note.createdAt).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <main className="max-w-3xl mx-auto px-6 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted hover:text-main mb-6">
        ← {t.back}
      </button>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      <h1 className="text-4xl font-bold text-main mb-2">{note.title}</h1>
      <p className="text-sm text-muted mb-6">{formattedDate}</p>

      <div className="text-main leading-relaxed prose">
        {parser(note.body)}
      </div>

      <div className="fixed bottom-6 right-6 flex gap-3">
        {note.archived ? (
          <button
            onClick={handleUnarchive}
            title={t.unarchive}
            disabled={actionLoading}
            className="bg-surface border border-app text-main w-12 h-12 rounded-full flex items-center justify-center shadow hover:opacity-90 text-xl disabled:opacity-60"
          >
            📤
          </button>
        ) : (
          <button
            onClick={handleArchive}
            title={t.archive}
            disabled={actionLoading}
            className="bg-surface border border-app text-main w-12 h-12 rounded-full flex items-center justify-center shadow hover:opacity-90 text-xl disabled:opacity-60"
          >
            📥
          </button>
        )}
        <button
          onClick={handleDelete}
          title={t.delete}
          disabled={actionLoading}
          className="bg-surface border border-app text-main w-12 h-12 rounded-full flex items-center justify-center shadow hover:opacity-90 text-xl disabled:opacity-60"
        >
          🗑️
        </button>
      </div>
    </main>
  );
}

export default DetailNotePage;