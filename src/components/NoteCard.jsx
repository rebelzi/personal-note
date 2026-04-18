import { Link } from 'react-router-dom';
import parser from 'html-react-parser';

const maxBodyLength = 50;

function NoteCard({ id, title, createdAt, body }) {
    const formattedDate = new Date(createdAt).toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    const previewBody = body.length > maxBodyLength ? body.slice(0, maxBodyLength) + '...' : body;

    return (
        <Link to={`/notes/${id}`}>
            <div className="border border-app rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer bg-surface">
                <h3 className="font-semibold text-main text-sm">{title}</h3>
                <p className="text-xs text-muted mt-1">{formattedDate}</p>
                <div className="text-xs text-muted leading-relaxed line-clamp-4">
                    {parser(previewBody)}
                </div>
            </div>
        </Link>
    );
}

export default NoteCard;