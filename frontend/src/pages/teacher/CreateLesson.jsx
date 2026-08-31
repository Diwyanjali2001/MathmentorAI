import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiArrowLeft,
  FiInfo,
} from "react-icons/fi";

import LessonForm from "../../components/teacher/LessonForm";

const CreateLesson = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          PAGE HEADER
      ====================================================== */}
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-purple-600 transition hover:bg-purple-100 hover:text-purple-800"
        >
          <FiArrowLeft />
          Back
        </button>

        {/* Header Card */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">

          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-100">
                <FiBookOpen className="text-2xl text-purple-700" />
              </div>

              {/* Title */}
              <div>
                <h1 className="text-2xl font-bold text-purple-800 sm:text-3xl">
                  Create Lesson
                </h1>

                <p className="mt-1 text-sm text-gray-500 sm:text-base">
                  Create a new mathematics lesson for your students.
                </p>
              </div>

            </div>

          </div>

          {/* Small purple line */}
          <div className="h-1 bg-gradient-to-r from-purple-500 via-purple-400 to-purple-200" />

        </div>

        {/* ===================================================
            INFORMATION
        ==================================================== */}
        <div className="mb-6 rounded-2xl border border-purple-100 bg-purple-50/70 p-4">

          <div className="flex items-start gap-3">

            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
              <FiInfo className="text-lg text-purple-600" />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-purple-800">
                Lesson Information
              </h2>

              <p className="mt-1 text-sm leading-6 text-purple-700/70">
                Add the lesson details, topic, grade, and learning content
                below. Make sure the information is clear and suitable for
                your students.
              </p>
            </div>

          </div>

        </div>

        {/* ===================================================
            LESSON FORM
        ==================================================== */}
        <div className="rounded-2xl border border-purple-100 bg-white shadow-sm">

          <div className="border-b border-purple-100 px-6 py-5">
            <h2 className="text-lg font-bold text-gray-800">
              Lesson Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter the required information to create the lesson.
            </p>
          </div>

          <div className="p-6">
            <LessonForm />
          </div>

        </div>

      </div>
    </div>
  );
};

export default CreateLesson;