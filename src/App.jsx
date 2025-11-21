import { useState } from "react";
import Form from "./comoponents/form";
import Notes from "./comoponents/Notes";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const Submithandler = (e) => {
    e.preventDefault();
    if (title.trim() === "" || detail.trim() === "")
      return alert("Fill all fields!");

    setTask([...task, { title, detail }]);
    setTitle("");
    setDetail("");
  };

  const deleteNote = (idx) => {
    const copy = [...task];
    copy.splice(idx, 1);
    setTask(copy);
  };

  return (
    <div
      className="w-full min-h-screen p-4 md:p-10 
flex flex-col md:flex-row gap-6
bg-linear-to-br from-[#ccd5ae] via-[#e9edc9] to-[#fefae0]"
    >
      {/* LEFT SIDE FORM */}
      <Form
        title={title}
        detail={detail}
        setDetail={setDetail}
        setTitle={setTitle}
        Submithandler={Submithandler}
      />

      {/* RIGHT SIDE NOTES */}
      <Notes task={task} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
