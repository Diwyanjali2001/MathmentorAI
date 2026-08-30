import { useState } from "react";
import Button from "../common/Button";

const LessonContentEditor = ({
  initialContent = "",
  onSave,
  loading = false,
}) => {
  const [content, setContent] = useState(initialContent);

  const handleSave = () => {
    onSave?.(content);
  };

  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">

      <div className="mb-4">
        <h2 className="text-xl font-bold">
          Lesson Content
        </h2>

        <p className="text-sm text-base-content/60">
          Add the educational content for this lesson.
        </p>
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter lesson content..."
        className="textarea textarea-bordered min-h-64 w-full focus:textarea-primary"
      />

      <div className="mt-4 flex justify-end">
        <Button
          onClick={handleSave}
          loading={loading}
        >
          Save Content
        </Button>
      </div>

    </div>
  );
};

export default LessonContentEditor;