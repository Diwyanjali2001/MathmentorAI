import {
  FiBookOpen,
  FiCheckCircle,
  FiInfo,
} from "react-icons/fi";

const LessonSlide = ({
  slide,
  slideNumber,
  totalSlides,
}) => {
  if (!slide) {
    return null;
  }

  // ---------------------------------------------------------
  // Different possible field names
  // ---------------------------------------------------------

  const title =
    slide.title ||
    slide.slideTitle ||
    slide.heading ||
    `Slide ${slideNumber}`;

  const content =
    slide.content ||
    slide.text ||
    slide.description ||
    "";

  const explanation =
    slide.explanation ||
    slide.details ||
    "";

  const example =
    slide.example ||
    slide.examples ||
    "";

  const formula =
    slide.formula ||
    slide.equation ||
    "";

  // ---------------------------------------------------------
  // Arrays
  // ---------------------------------------------------------

  const points =
    Array.isArray(slide.points)
      ? slide.points
      : Array.isArray(slide.bullets)
      ? slide.bullets
      : Array.isArray(slide.keyPoints)
      ? slide.keyPoints
      : [];

  const steps =
    Array.isArray(slide.steps)
      ? slide.steps
      : [];

  // ---------------------------------------------------------
  // Render
  // ---------------------------------------------------------

  return (
    <div className="overflow-hidden rounded-2xl border border-purple-100 bg-base-100 shadow-md transition-shadow duration-300 hover:shadow-lg">

      {/* =====================================================
          SLIDE HEADER
      ====================================================== */}

      <div className="border-b border-purple-100 bg-gradient-to-r from-purple-50 to-violet-50 px-6 py-6">

        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
            <FiBookOpen className="text-purple-600" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
            Slide {slideNumber} of {totalSlides}
          </span>
        </div>

        <h2 className="text-2xl font-bold leading-tight text-gray-800">
          {title}
        </h2>

      </div>

      {/* =====================================================
          SLIDE BODY
      ====================================================== */}

      <div className="space-y-6 p-6">

        {/* ---------------------------------------------------
            Main content
        ---------------------------------------------------- */}

        {content && (
          <div>
            <p className="whitespace-pre-line text-base leading-8 text-gray-700">
              {content}
            </p>
          </div>
        )}

        {/* ---------------------------------------------------
            Explanation
        ---------------------------------------------------- */}

        {explanation && (
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">

            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100">
                <FiInfo className="text-blue-600" />
              </div>

              <h3 className="font-bold text-blue-700">
                Explanation
              </h3>
            </div>

            <p className="whitespace-pre-line text-sm leading-7 text-blue-900">
              {explanation}
            </p>

          </div>
        )}

        {/* ---------------------------------------------------
            Formula
        ---------------------------------------------------- */}

        {formula && (
          <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-5">

            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-purple-500">
              Formula
            </p>

            <div className="rounded-xl border border-purple-100 bg-white p-5 shadow-sm">
              <p className="whitespace-pre-line text-center font-mono text-lg font-semibold text-purple-800">
                {formula}
              </p>
            </div>

          </div>
        )}

        {/* ---------------------------------------------------
            Points
        ---------------------------------------------------- */}

        {points.length > 0 && (
          <div>

            <div className="mb-4 flex items-center gap-2">
              <div className="h-6 w-1 rounded-full bg-purple-600" />

              <h3 className="text-lg font-bold text-gray-800">
                Key Points
              </h3>
            </div>

            <div className="space-y-3">

              {points.map(
                (point, index) => (
                  <div
                    key={index}
                    className="
                      flex items-start gap-3
                      rounded-xl
                      border border-purple-100
                      bg-purple-50/40
                      p-4
                      transition-colors
                      hover:bg-purple-50
                    "
                  >

                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-100">
                      <FiCheckCircle className="text-purple-600" />
                    </div>

                    <p className="text-sm leading-7 text-gray-700">
                      {typeof point ===
                      "string"
                        ? point
                        : point.text ||
                          point.content ||
                          JSON.stringify(
                            point
                          )}
                    </p>

                  </div>
                )
              )}

            </div>

          </div>
        )}

        {/* ---------------------------------------------------
            Steps
        ---------------------------------------------------- */}

        {steps.length > 0 && (
          <div>

            <div className="mb-4 flex items-center gap-2">
              <div className="h-6 w-1 rounded-full bg-violet-600" />

              <h3 className="text-lg font-bold text-gray-800">
                Step by Step
              </h3>
            </div>

            <div className="space-y-3">

              {steps.map(
                (step, index) => (
                  <div
                    key={index}
                    className="
                      flex gap-4
                      rounded-2xl
                      border border-gray-100
                      bg-gray-50
                      p-4
                      transition-all
                      duration-200
                      hover:border-purple-100
                      hover:bg-purple-50/40
                    "
                  >

                    <div className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-full
                      bg-gradient-to-br
                      from-purple-600
                      to-violet-600
                      text-sm font-bold
                      text-white
                      shadow-sm
                    ">
                      {index + 1}
                    </div>

                    <p className="whitespace-pre-line pt-1 text-sm leading-7 text-gray-700">
                      {typeof step ===
                      "string"
                        ? step
                        : step.text ||
                          step.content ||
                          step.description ||
                          JSON.stringify(
                            step
                          )}
                    </p>

                  </div>
                )
              )}

            </div>

          </div>
        )}

        {/* ---------------------------------------------------
            Example
        ---------------------------------------------------- */}

        {example && (
          <div className="rounded-2xl border border-green-100 bg-green-50/70 p-5">

            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100">
                <FiCheckCircle className="text-green-600" />
              </div>

              <h3 className="font-bold text-green-700">
                Example
              </h3>
            </div>

            <p className="whitespace-pre-line text-sm leading-7 text-green-900">
              {typeof example ===
              "string"
                ? example
                : JSON.stringify(
                    example,
                    null,
                    2
                  )}
            </p>

          </div>
        )}

        {/* ---------------------------------------------------
            If slide itself has unknown structure
        ---------------------------------------------------- */}

        {!content &&
          !explanation &&
          !formula &&
          points.length === 0 &&
          steps.length === 0 &&
          !example && (
            <pre className="overflow-x-auto rounded-2xl border border-gray-100 bg-gray-50 p-5 text-sm leading-6 text-gray-700">
              {JSON.stringify(
                slide,
                null,
                2
              )}
            </pre>
          )}

      </div>
    </div>
  );
};

export default LessonSlide;