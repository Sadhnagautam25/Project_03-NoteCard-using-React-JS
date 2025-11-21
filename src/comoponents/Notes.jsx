import NoteCard from "./NoteCard";

const Notes = ({ task, deleteNote }) => {
  return (
    <div className="w-full md:w-1/2 bg-[#fefae0] rounded-xl shadow-lg p-6 overflow-auto">
      <h1 className="text-2xl md:text-3xl font-semibold mb-6">Your Notes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {task.map((elem, idx) => (
          <NoteCard key={idx} elem={elem} idx={idx} deleteNote={deleteNote} />
        ))}
      </div>
    </div>
  );
};

export default Notes;
