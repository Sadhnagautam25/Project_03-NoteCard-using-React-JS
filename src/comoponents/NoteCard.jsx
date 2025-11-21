const NoteCard = ({ elem, deleteNote, idx }) => {
  return (
    <div className="w-full h-40 bg-yellow-100 shadow-md rounded-lg p-3 relative">
      <h2 className="font-bold text-lg capitalize">{elem.title}</h2>
      <p className="text-sm mt-2 overflow-hidden">{elem.detail}</p>

      <button
        onClick={() => deleteNote(idx)}
        className="absolute bottom-2 right-2 text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};

export default NoteCard;
