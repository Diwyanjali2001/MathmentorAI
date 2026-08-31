import { useEffect, useState } from "react";
import {
  FiBookOpen,
  FiSave,
  FiFileText,
} from "react-icons/fi";

import Button from "../common/Button";

const LessonContentEditor = ({
  initialContent = "",
  onSave,
  loading = false,
}) => {
  const [content, setContent] = useState(initialContent);

  // Update content if initialContent changes
  useEffect(() => {
    setContent(initialContent);
  }, [initialContent]);

  const handleSave = () => {
    if (!content.trim()) {
      return;
    }

    onSave?.(content.trim());
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="border-b border-purple-100 bg-gradient-to-r from-purple-50 to-white px-6 py-5">

        <div className="flex items-center gap-4">

          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100">
            <FiBookOpen className="text-2xl text-purple-700" />
          </div>

          {/* Title */}
          <div>
            <h2 className="text-xl font-bold text-purple-800">
              Lesson Content
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Add the educational content for this lesson.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          EDITOR
      ====================================================== */}

      <div className="p-6">

        <div className="mb-2 flex items-center gap-2">
          <FiFileText className="text-purple-600" />

          <label className="text-sm font-semibold text-gray-700">
            Content
          </label>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write the lesson content here..."
          className="
            min-h-72
            w-full
            resize-y
            rounded-xl
            border
            border-purple-200
            bg-purple-50/20
            p-4
            text-sm
            leading-7
            text-gray-700
            outline-none
            transition
            placeholder:text-gray-400
            focus:border-purple-500
            focus:bg-white
            focus:ring-4
            focus:ring-purple-100
          "
        />

        {/* Character / content indicator */}
        <div className="mt-2 flex justify-between text-xs text-gray-400">
          <span>
            Add clear and student-friendly learning content.
          </span>

          <span>
            {content.length} characters
          </span>
        </div>

        {/* ===================================================
            SAVE BUTTON
        ==================================================== */}

        <div className="mt-6 flex justify-end">

          <Button
            onClick={handleSave}
            loading={loading}
            disabled={!content.trim() || loading}
            className="gap-2 rounded-xl bg-purple-700 px-5 text-white hover:bg-purple-800"
          >
            {!loading && <FiSave />}
            {loading ? "Saving..." : "Save Content"}
          </Button>

        </div>

      </div>

    </div>
  );
};

export default LessonContentEditor;