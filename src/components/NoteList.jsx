import NoteCard from './NoteCard';

function NoteList({ notes, emptyMessage }) {
  if (notes.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm mt-10">{emptyMessage}</p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {notes.map((note) => (
        <NoteCard key={note.id} {...note} />
      ))}
    </div>
  );
}

export default NoteList;