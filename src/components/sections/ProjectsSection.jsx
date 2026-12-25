import { useState } from "react";
import ProjectCard from "../projects/ProjectCard";
import projects, {
  projectCategories,
} from "../../data/projects";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="projects"
      style={{
        background: "#09090f",
        padding: "100px 24px",
        color: "white",
        fontFamily: "inherit",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* HEADING */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "45px",
          }}
        >
          <span
            style={{
              color: "#c084fc",
              background: "#9333ea20",
              border: "1px solid #9333ea60",
              borderRadius: "30px",
              padding: "10px 20px",
              fontSize: "12px",
              letterSpacing: "3px",
            }}
          >
            MY PORTFOLIO
          </span>

          <h2
            style={{
              fontSize: "clamp(36px, 6vw, 72px)",
              fontWeight: "800",
              margin: "28px 0 15px",
              lineHeight: "1.1",
            }}
          >
            Projects I've{" "}
            <span style={{ color: "#a855f7" }}>
              Built.
            </span>
          </h2>

          <p
            style={{
              color: "#aaa",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.7",
            }}
          >
            A collection of real-world websites, mobile
            applications and digital experiences built with
            modern technologies.
          </p>

          <p
            style={{
              color: "#777",
              marginTop: "20px",
              fontSize: "14px",
            }}
          >
            {projects.length} Projects & Counting
          </p>
        </div>

        {/* FILTERS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "45px",
          }}
        >
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              style={{
                border:
                  activeCategory === category
                    ? "1px solid #9333ea"
                    : "1px solid #333",
                background:
                  activeCategory === category
                    ? "#9333ea"
                    : "transparent",
                color: "white",
                padding: "12px 20px",
                borderRadius: "30px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "24px",
          }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p style={{ textAlign: "center", color: "#888" }}>
            No projects found.
          </p>
        )}

        {/* CONTACT */}
        <div
          style={{
            marginTop: "70px",
            padding: "50px 20px",
            textAlign: "center",
            border: "1px solid #9333ea40",
            borderRadius: "24px",
            background:
              "linear-gradient(135deg, #9333ea15, #11111a)",
          }}
        >
          <h3 style={{ fontSize: "30px", margin: "0 0 12px" }}>
            Have a project in mind?
          </h3>

          <p style={{ color: "#aaa", marginBottom: "28px" }}>
            Let's build something meaningful together.
          </p>

          <a
            href="#contact"
            style={{
              display: "inline-block",
              background: "#9333ea",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "600",
            }}
          >
            Let's Work Together ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;