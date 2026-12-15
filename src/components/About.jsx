import React from "react";
import { getExperienceText } from "../utils/experience";

const About = ({ darkMode, visibleElements }) => {
  const experienceText = getExperienceText();

  return (
    <section
      id="about"
      className={`py-24 px-6 transition-colors duration-500 ${
        darkMode ? "bg-slate-900/50" : "bg-white"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <h2
          data-animate-id="about-heading"
          className={`text-5xl font-serif mb-8 scroll-reveal transition-colors duration-500 ${
            darkMode ? "text-slate-100" : "text-slate-900"
          } ${visibleElements.has("about-heading") ? "visible" : ""}`}
        >
          About Me
        </h2>

        <div className="space-y-6 text-lg leading-relaxed">

          {/* Paragraph 1: Professional Introduction */}
          <p
            data-animate-id="about-p1"
            className={`scroll-reveal-left transition-colors duration-500 ${
              darkMode ? "text-slate-300" : "text-slate-700"
            } ${visibleElements.has("about-p1") ? "visible" : ""}`}
            style={{ transitionDelay: "0.1s" }}
          >
            I'm a{" "}
            <span
              className={`font-bold transition-colors duration-500 ${
                darkMode ? "text-slate-100" : "text-slate-900"
              }`}
            >
              Senior Associate Consultant with {experienceText}
            </span>{" "}
            of experience across{" "}
            <span className="font-bold text-orange-500">
              Cloud Engineering, DevOps, Generative AI, and Agentic AI.
            </span>{" "}
            My expertise lies in designing and developing intelligent
            applications that combine AI capabilities with enterprise
            automation to solve real-world business challenges.
          </p>

          {/* Paragraph 2: AI and Agentic AI Experience */}
          <p
            data-animate-id="about-p2"
            className={`scroll-reveal-right transition-colors duration-500 ${
              darkMode ? "text-slate-300" : "text-slate-700"
            } ${visibleElements.has("about-p2") ? "visible" : ""}`}
            style={{ transitionDelay: "0.2s" }}
          >
            I've worked on{" "}
            <span className="font-bold text-orange-500">
              RAG-based knowledge retrieval systems, AI-powered incident
              investigation and remediation, multi-agent workflows,
              and intelligent automation solutions.
            </span>{" "}
            My technical experience includes LLMs, embeddings, vector
            databases, LangChain, LangGraph, CrewAI, AWS Bedrock,
            MCP, and enterprise API integrations.
          </p>

          {/* Paragraph 3: Cloud, DevOps and Continuous Learning */}
          <p
            data-animate-id="about-p3"
            className={`scroll-reveal-left transition-colors duration-500 ${
              darkMode ? "text-slate-300" : "text-slate-700"
            } ${visibleElements.has("about-p3") ? "visible" : ""}`}
            style={{ transitionDelay: "0.3s" }}
          >
            Beyond AI, I bring hands-on experience in{" "}
            <span
              className={`font-bold transition-colors duration-500 ${
                darkMode ? "text-slate-100" : "text-slate-900"
              }`}
            >
              AWS Cloud, Infrastructure as Code, containerization,
              CI/CD, observability, and cloud automation.
            </span>{" "}
            I'm also exploring advanced AI evaluation and orchestration
            approaches using{" "}
            <span className="font-bold text-orange-500">
              RAGAS, LangSmith, and n8n,
            </span>{" "}
            with a focus on building reliable, scalable, and
            production-ready AI solutions.
          </p>

        </div>
      </div>
    </section>
  );
};

export default About;