import { useState } from "react";

export function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  if (!project) return null;

  const {
    title = "Project",
    subtitle = "Digital Experience",
    description = "",
    tech = [],
    image = "",
    live = "",
    github = "",
    status = "Completed",
    color = "#a855f7",
  } = project;

  return (
    <article
      style={{
        background: "#11111a",
        border: "1px solid #292938",
        borderRadius: "24px",
        overflow: "hidden",
        color: "white",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-8px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <div
        style={{
          height: "220px",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${color}40, #11111a)`,
          overflow: "hidden",
        }}
      >
        {image && !imageError ? (
          <img
            src={image}
            alt={title}
            onError={() => setImageError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <h3
              style={{
                color,
                fontSize: "32px",
                fontWeight: "800",
                margin: 0,
              }}
            >
              {title}
            </h3>

            <p
              style={{
                color: "#aaa",
                fontSize: "12px",
                letterSpacing: "2px",
              }}
            >
              {subtitle}
            </p>
          </div>
        )}

        <span
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            background: "#09090f",
            borderRadius: "30px",
            padding: "7px 14px",
            fontSize: "12px",
          }}
        >
          {status}
        </span>
      </div>

      <div style={{ padding: "24px" }}>
        <p
          style={{
            color,
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: "8px",
          }}
        >
          {subtitle}
        </p>

        <h3 style={{ fontSize: "24px", margin: "0 0 12px" }}>
          {title}
        </h3>

        <p
          style={{
            color: "#aaa",
            fontSize: "14px",
            lineHeight: "1.7",
            minHeight: "72px",
          }}
        >
          {description}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginTop: "20px",
          }}
        >
          {tech.map((item) => (
            <span
              key={item}
              style={{
                background: "#20202b",
                border: "1px solid #30303d",
                borderRadius: "8px",
                padding: "7px 12px",
                fontSize: "12px",
                color: "#ddd",
              }}
            >
              {item}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "28px",
          }}
        >
          {live ? (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#9333ea",
                color: "white",
                padding: "12px 20px",
                borderRadius: "10px",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              Live Demo ↗
            </a>
          ) : (
            <span
              style={{
                color: "#888",
                padding: "12px 0",
                fontSize: "14px",
              }}
            >
              {status}
            </span>
          )}

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                border: "1px solid #444",
                color: "white",
                padding: "12px 20px",
                borderRadius: "10px",
                textDecoration: "none",
              }}
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;