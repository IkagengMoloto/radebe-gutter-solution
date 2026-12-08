
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Images,
  X,
  MapPin
} from "lucide-react";

import "./Projects.css";

// =======================================
// RADEBE GUTTER SOLUTION - PROJECT GALLERY
// =======================================

const projects = [
  {
    id: 1,
    title: "Residential Gutter Installation",
    location: "Soshanguve, Pretoria",
    category: "Residential",
    image: "/images/project1.jpg"
  },

  {
    id: 2,
    title: "Modern Home Guttering",
    location: "Centurion",
    category: "Residential",
    image: "/images/project2-new.jpeg"
  },

  {
    id: 3,
    title: "Commercial Gutter Installation",
    location: "Midrand",
    category: "Commercial",
    image: "/images/project3-new.jpeg"
  },

  {
    id: 4,
    title: "Gutter Repairs",
    location: "Pretoria",
    category: "Repairs",
    image: "/images/project4-new.jpeg"
  },

  {
    id: 5,
    title: "Townhouse Gutter Installation",
    location: "Johannesburg",
    category: "Residential",
    image: "/images/project5.jpg"
  },

  {
    id: 6,
    title: "Commercial Rainwater Drainage",
    location: "Gauteng",
    category: "Commercial",
    image: "/images/project6-new.jpeg"
  },

  {
    id: 7,
    title: "Roof Lining & Fascia Installation",
    location: "Gauteng",
    category: "Roof Lining",
    image: "/images/roof-lining.jpeg"
  }
];

// =======================================
// PROJECT FILTER CATEGORIES
// =======================================

const categories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Repairs",
  "Roof Lining"
];

export default function Projects() {

  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [selectedProject, setSelectedProject] =
    useState(null);

  // =====================================
  // FILTER PROJECTS
  // =====================================

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  // =====================================
  // CLOSE MODAL USING ESC KEY
  // =====================================

  useEffect(() => {

    if (!selectedProject) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, [selectedProject]);

  return (
    <main className="projects-page">

      {/* ===================================
          PROJECTS PAGE BANNER
      =================================== */}

      <section className="projects-banner">

        <span>OUR PORTFOLIO</span>

        <h1>Our Completed Projects</h1>

        <p>
          Discover quality gutter installations,
          roof lining, repairs and maintenance
          by Radebe Gutter Solution.
        </p>

      </section>

      {/* ===================================
          PROJECT GALLERY
      =================================== */}

      <section className="projects-content">

        <div className="projects-heading">

          <span>QUALITY WORKMANSHIP</span>

          <h2>Explore Our Work</h2>

          <p>
            Professional gutter and roofline solutions
            for residential and commercial properties.
          </p>

        </div>

        {/* PROJECT FILTER BUTTONS */}

        <div className="projects-filters">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>

          ))}

        </div>

        {/* =================================
            PROJECT CARDS
        ================================= */}

        <div className="projects-grid">

          {filteredProjects.map((project) => (

            <article
              className="project-card"
              key={project.id}
            >

              <button
                type="button"
                className="project-image-button"
                onClick={() =>
                  setSelectedProject(project)
                }
                aria-label={`View ${project.title}`}
              >

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                />

                <span className="project-image-overlay">

                  <Images size={28} />

                  View Project

                </span>

              </button>

              <div className="project-info">

                <span>
                  {project.category}
                </span>

                <h3>
                  {project.title}
                </h3>

                <p>
                  <MapPin size={15} />
                  {project.location}
                </p>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* ===================================
          CONTACT / QUOTATION SECTION
      =================================== */}

      <section className="projects-cta">

        <h2>
          Your Property Could Be Our Next Project
        </h2>

        <p>
          Contact us for a free on-site quotation.
        </p>

        <Link to="/contact">

          Request a Free Quote

          <ArrowRight size={18} />

        </Link>

      </section>

      {/* ===================================
          PROJECT IMAGE PREVIEW MODAL
      =================================== */}

      {selectedProject && (

        <div
          className="project-modal"
          onClick={() =>
            setSelectedProject(null)
          }
        >

          <div
            className="project-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <button
              type="button"
              className="project-modal-close"
              onClick={() =>
                setSelectedProject(null)
              }
              aria-label="Close project"
            >

              <X size={24} />

            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
            />

            <div className="project-modal-details">

              <h2>
                {selectedProject.title}
              </h2>

              <p>
                <MapPin size={16} />
                {selectedProject.location}
              </p>

              <p>
                {selectedProject.category}
              </p>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}
