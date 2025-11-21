const Form = ({ title, detail, setTitle, setDetail, Submithandler }) => {
  return (
    <div
      className="w-full md:w-1/2 rounded-xl shadow-xl p-6 
                 bg-white/20 backdrop-blur-xl border border-white/30"
    >
      <h1 className="text-3xl font-semibold mb-6 text-gray-800 tracking-wide">
        Create a Note
      </h1>

      <form onSubmit={Submithandler} className="flex flex-col gap-5">
        {/* INPUT */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter Title"
          className="px-4 py-3 border border-white/40 bg-white/30 
                     backdrop-blur-md rounded-xl shadow-sm
                     focus:ring-2 focus:ring-[#90a955] outline-none
                     placeholder-gray-600"
        />

        {/* TEXTAREA */}
        <textarea
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Enter Details"
          className="h-32 px-4 py-3 border border-white/40 bg-white/30 
                     backdrop-blur-md rounded-xl shadow-sm resize-none
                     focus:ring-2 focus:ring-[#90a955] outline-none
                     placeholder-gray-600"
        ></textarea>

        {/* BUTTON */}
        <button
          className="bg-[#94a460] text-white py-3 text-shadow-xs text-shadow-black rounded-xl
                     hover:bg-[#839156] transition-all shadow-lg
                     active:scale-95"
        >
          Add Note
        </button>
      </form>
    </div>
  );
};

export default Form;
