import LessonCard from "./LessonCard";

const TopicLessonList = ({
  topic,
  lessons = [],
}) => {
  const filteredLessons = topic
    ? lessons.filter(
        (lesson) =>
          lesson.topic?.toLowerCase() ===
          topic.toLowerCase()
      )
    : lessons;

  // =========================================================
  // NO LESSONS
  // =========================================================

  if (filteredLessons.length === 0) {
    return (
      <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm">
        <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-10 text-center">

          {/* Icon */}

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50">
            <svg
              className="h-7 w-7 text-purple-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18s-3.332.477-4.5 1.253"
              />
            </svg>
          </div>

          <h3 className="text-lg font-bold text-gray-800">
            No Lessons Found
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            {topic
              ? `There are no lessons available for ${topic}.`
              : "There are no lessons available at the moment."}
          </p>

        </div>
      </div>
    );
  }

  // =========================================================
  // LESSON LIST
  // =========================================================

  return (
    <div className="space-y-5">

      {/* Section Header */}

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-gray-800">
            {topic
              ? `${topic} Lessons`
              : "Available Lessons"}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {filteredLessons.length}{" "}
            {filteredLessons.length === 1
              ? "lesson"
              : "lessons"}{" "}
            available
          </p>
        </div>

        {/* Count Badge */}

        <div className="hidden rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700 sm:block">
          {filteredLessons.length} Lessons
        </div>

      </div>

      {/* Cards */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((lesson, index) => (
          <LessonCard
            key={
              lesson.id ||
              lesson.lessonId ||
              index
            }
            lesson={lesson}
          />
        ))}
      </div>

    </div>
  );
};

export default TopicLessonList;