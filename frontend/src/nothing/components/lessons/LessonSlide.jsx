import { FiImage } from "react-icons/fi";

const LessonSlide = ({ slide }) => {
  return (
    <div className="card min-h-[400px] border border-base-300 bg-base-100 shadow-lg">
      <div className="card-body">

        <div className="mb-4">
          <p className="text-sm font-medium text-primary">
            {slide?.topic || "Mathematics"}
          </p>

          <h1 className="mt-1 text-2xl font-bold">
            {slide?.title || "Lesson Slide"}
          </h1>
        </div>

        {slide?.image && (
          <div className="mb-5 overflow-hidden rounded-xl">
            <img
              src={slide.image}
              alt={slide.title || "Lesson"}
              className="max-h-80 w-full object-cover"
            />
          </div>
        )}

        {!slide?.image && (
          <div className="mb-5 flex h-40 items-center justify-center rounded-xl bg-base-200">
            <FiImage className="text-4xl text-base-content/30" />
          </div>
        )}

        <div className="prose max-w-none">
          <p>
            {slide?.content ||
              "Lesson content will appear here."}
          </p>
        </div>

      </div>
    </div>
  );
};

export default LessonSlide;