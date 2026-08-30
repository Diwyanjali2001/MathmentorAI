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

  if (filteredLessons.length === 0) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-10 text-center">
        <h3 className="text-lg font-semibold">
          No lessons found
        </h3>

        <p className="mt-2 text-sm text-base-content/60">
          There are no lessons available for this topic.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {filteredLessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
        />
      ))}
    </div>
  );
};

export default TopicLessonList;