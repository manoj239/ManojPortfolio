import React from "react";

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, "");
const RESUME_PATH = `${BASE_URL}/Manoj_Kumar_Borra_Resume.pdf`;

const Resume = ({ darkMode, visibleElements }) => {
  return (
    <section
      id="resume"
      className={`py-24 px-6 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800"
          : "bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2
            data-animate-id="resume-heading"
            className={`text-5xl font-serif mb-4 scroll-reveal transition-colors duration-500 ${
              darkMode ? "text-slate-100" : "text-slate-900"
            } ${visibleElements.has("resume-heading") ? "visible" : ""}`}
          >
            Resume
          </h2>
          <p
            data-animate-id="resume-subheading"
            className={`text-lg scroll-reveal transition-colors duration-500 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            } ${visibleElements.has("resume-subheading") ? "visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Learn more about my experience, skills, and background.
          </p>
        </div>

        <div
          data-animate-id="resume-card"
          className={`rounded-2xl border p-8 sm:p-10 text-center shadow-md hover:shadow-xl transition-all duration-300 scroll-scale ${
            darkMode
              ? "bg-gray-800/80 border-gray-700"
              : "bg-white border-slate-200"
          } ${visibleElements.has("resume-card") ? "visible" : ""}`}
        >
          <div
            className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border-2 ${
              darkMode
                ? "bg-gradient-to-br from-orange-500/20 to-amber-500/20 border-orange-500/30 text-orange-400"
                : "bg-gradient-to-br from-orange-100 to-amber-100 border-orange-300 text-orange-600"
            }`}
            aria-hidden="true"
          >
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
                d="M7 3.75h7.5L19.25 8.5v11.75a1 1 0 01-1 1h-11.5a1 1 0 01-1-1v-15.5a1 1 0 011-1zM14 4v5h5M8 13h8M8 16.5h8"
              />
            </svg>
          </div>

          <h3
            className={`text-2xl font-serif mb-3 transition-colors duration-500 ${
              darkMode ? "text-slate-100" : "text-slate-900"
            }`}
          >
            Manoj Kumar Borra
          </h3>
          <p
            className={`mb-8 leading-relaxed transition-colors duration-500 ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            GenAI &amp; Agentic AI Engineer
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={RESUME_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3 font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:from-orange-600 hover:to-amber-600 hover:shadow-lg"
            >
              <span>View Resume</span>
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 3h7v7m-1-6L10 14m-4-7H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-1"
                />
              </svg>
            </a>
            <a
              href={RESUME_PATH}
              download="Manoj_Kumar_Borra_Resume.pdf"
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3 font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                darkMode
                  ? "border-slate-600 text-slate-200 hover:bg-slate-700 hover:border-slate-500"
                  : "border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400"
              }`}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 3v12m0 0l-4-4m4 4l4-4m-9 6v3h10v-3"
                />
              </svg>
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
