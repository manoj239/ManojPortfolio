import React from "react";

const Work = ({ darkMode, visibleElements }) => {
  return (
    <section
      id="work"
      className={`py-24 px-6 transition-colors duration-500 ${
        darkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2
          data-animate-id="work-heading"
          className={`text-5xl font-serif scroll-reveal transition-colors duration-500 ${
            darkMode ? "text-slate-100" : "text-slate-900"
          } ${visibleElements.has("work-heading") ? "visible" : ""}`}
        >
          From Cloud Engineering to Agentic AI
        </h2>
        <p
          data-animate-id="work-text"
          className={`text-xl leading-relaxed max-w-2xl mx-auto scroll-reveal transition-colors duration-500 ${
            darkMode ? "text-slate-300" : "text-slate-700"
          } ${visibleElements.has("work-text") ? "visible" : ""}`}
          style={{ transitionDelay: "0.1s" }}
        >
          My journey began with cloud infrastructure, DevOps, 
          and automation, where I built a strong foundation in 
          developing reliable and scalable systems. Over time,
          I expanded into Generative AI and Agentic AI, 
          specializing in intelligent applications that combine
          knowledge retrieval, autonomous agents, multi-agent
          workflows, and enterprise integrations. Today, I
          bring together AI engineering, AWS Cloud, and DevOps 
          expertise to build practical solutions using
          LangChain, LangGraph, CrewAI, AWS Bedrock, MCP,
          and n8n. My focus is on simplifying complex 
          processes, improving operational efficiency, and 
          delivering meaningful business outcomes through 
          intelligent automation. I'm passionate about the 
          intersection of AI, cloud technologies, and 
          automation. If you'd like to exchange ideas, explore
          emerging technologies, or discuss potential 
          collaborations, let's connect! 😊...
        </p>
      </div>
    </section>
  );
};

export default Work;
