import { FiGlobe } from "react-icons/fi";

const LanguageSelector = ({
  language = "en",
  onChange,
}) => {
  return (
    <div className="dropdown dropdown-end">
      <button
        tabIndex={0}
        className="btn btn-ghost gap-2"
      >
        <FiGlobe className="text-lg" />

        <span>
          {language === "si" ? "සිංහල" : "English"}
        </span>
      </button>

      <ul
        tabIndex={0}
        className="dropdown-content menu z-[60] mt-2 w-40 rounded-box bg-base-100 p-2 shadow-lg"
      >
        <li>
          <button
            onClick={() => onChange("en")}
            className={language === "en" ? "active" : ""}
          >
            English
          </button>
        </li>

        <li>
          <button
            onClick={() => onChange("si")}
            className={language === "si" ? "active" : ""}
          >
            සිංහල
          </button>
        </li>
      </ul>
    </div>
  );
};

export default LanguageSelector;