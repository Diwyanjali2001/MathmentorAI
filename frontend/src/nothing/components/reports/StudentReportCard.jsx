import {
  FiAward,
  FiBookOpen,
  FiTarget,
  FiTrendingUp,
} from "react-icons/fi";

const StudentReportCard = ({ student = {} }) => {
  const cards = [
    {
      title: "Overall Progress",
      value: `${student.progress || 0}%`,
      icon: FiTrendingUp,
    },
    {
      title: "Average Score",
      value: `${student.averageScore || 0}%`,
      icon: FiAward,
    },
    {
      title: "Lessons Completed",
      value: student.lessonsCompleted || 0,
      icon: FiBookOpen,
    },
    {
      title: "Weak Topics",
      value: student.weakTopics || 0,
      icon: FiTarget,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="card border border-base-300 bg-base-100 shadow-sm"
          >
            <div className="card-body">

              <div className="flex items-center justify-between">
                <p className="text-sm text-base-content/60">
                  {card.title}
                </p>

                <Icon className="text-xl text-primary" />
              </div>

              <h2 className="text-2xl font-bold">
                {card.value}
              </h2>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StudentReportCard;