import { FiGlobe, FiChevronDown, FiCheck } from "react-icons/fi";

const LanguageSelector = ({
  language = "en",
  onChange,
}) => {
  const isSinhala = language === "si";

  return (
    <div className="dropdown dropdown-end">
      {/* Language Button */}
      <button
        type="button"
        tabIndex={0}
        className="
          btn btn-ghost
          h-10 min-h-10
          gap-2
          rounded-xl
          px-3
          normal-case
          transition-all
          duration-200
          hover:bg-primary/10
          hover:text-primary
        "
      >
        <FiGlobe className="text-lg" />

        <span className="hidden font-medium sm:inline">
          {isSinhala ? "සිංහල" : "English"}
        </span>

        <FiChevronDown
          className="
            text-sm
            opacity-60
            transition-transform
            duration-200
          "
        />
      </button>

      {/* Dropdown */}
      <ul
        tabIndex={0}
        className="
          dropdown-content
          menu
          z-[60]
          mt-2
          w-44
          rounded-2xl
          border
          border-base-300
          bg-base-100
          p-2
          shadow-xl
        "
      >
        {/* English */}
        <li>
          <button
            type="button"
            onClick={() => onChange?.("en")}
            className={`
              flex
              items-center
              justify-between
              rounded-xl
              px-3
              py-2.5
              text-sm
              transition-all
              duration-200
              ${
                language === "en"
                  ? "bg-primary/10 font-semibold text-primary"
                  : "hover:bg-base-200"
              }
            `}
          >
            <span className="flex items-center gap-2">
              <FiGlobe className="text-base" />
              English
            </span>

            {language === "en" && (
              <FiCheck className="text-primary" />
            )}
          </button>
        </li>

        {/* Sinhala */}
        <li>
          <button
            type="button"
            onClick={() => onChange?.("si")}
            className={`
              flex
              items-center
              justify-between
              rounded-xl
              px-3
              py-2.5
              text-sm
              transition-all
              duration-200
              ${
                language === "si"
                  ? "bg-primary/10 font-semibold text-primary"
                  : "hover:bg-base-200"
              }
            `}
          >
            <span className="flex items-center gap-2">
              <FiGlobe className="text-base" />
              සිංහල
            </span>

            {language === "si" && (
              <FiCheck className="text-primary" />
            )}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default LanguageSelector;