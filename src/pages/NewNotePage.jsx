import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../api';
import Modal from '../components/Modal';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

const MAX_TITLE = 30;

function NewNotePage() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language];

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const bodyRef = useRef(null);

  function stripHtml(html) {
    return html.replace(/<[^>]*>/g, '').trim();
  }

  function handleTitleChange(e) {
    if (e.target.value.length <= MAX_TITLE) {
      setTitle(e.target.value);
    }
  }

  function handleBodyInput(event) {
    setBody(event.currentTarget.innerHTML);
  }

  async function handleSubmit() {
    const cleanTitle = title.trim();
    const cleanBody = stripHtml(body);

    if (!cleanTitle && !cleanBody) return setModalMessage('Judul dan isi catatan tidak boleh kosong!');
    if (!cleanTitle) return setModalMessage('Judul catatan tidak boleh kosong!');
    if (!cleanBody) return setModalMessage('Isi catatan tidak boleh kosong!');

    setSaving(true);
    try {
      await addNote({ title: cleanTitle, body });
      navigate('/');
    } catch (err) {
      setModalMessage(err.message || 'Gagal menyimpan catatan');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-8 relative">
      {modalMessage && <Modal message={modalMessage} onClose={() => setModalMessage('')} />}

      <div className="mb-4">
        <input
          type="text"
          placeholder={t.titlePlaceholder}
          value={title}
          onChange={handleTitleChange}
          className="w-full text-3xl font-bold bg-transparent border-none outline-none text-main placeholder:text-muted"
        />
        <p className={`text-xs mt-1 text-right ${title.length >= MAX_TITLE ? 'text-red-400' : 'text-muted'}`}>
          {title.length}/{MAX_TITLE}
        </p>
      </div>

      <div
        ref={bodyRef}
        contentEditable
        onInput={handleBodyInput}
        data-placeholder={t.bodyPlaceholder}
        className="w-full min-h-64 border border-app rounded-lg p-4 text-sm text-main focus:outline-none focus:ring-2 focus:ring-indigo-300 empty:before:content-[attr(data-placeholder)] empty:before:text-muted"
      />

      <button
        onClick={handleSubmit}
        title={t.save}
        disabled={saving}
        className="fixed bottom-6 right-6 bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-700 text-xl disabled:opacity-60"
      >
        {saving ? '…' : '✓'}
      </button>
    </main>
  );
}

export default NewNotePage;