import { useState } from "react";
import { toast } from "react-hot-toast";

const LessonContentEditor = () => {
  const [content, setContent] = useState("");

  const handleSave = () => {
    toast.success("Lesson content saved.");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Lesson Content Editor</h1>

      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">
          <label className="font-semibold">Lesson Content</label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="textarea textarea-bordered min-h-64 w-full"
            placeholder="Enter lesson content..."
          />

          <button onClick={handleSave} className="btn btn-primary mt-4">
            Save Content
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonContentEditor;