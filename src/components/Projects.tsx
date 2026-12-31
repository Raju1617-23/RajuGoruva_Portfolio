"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";

const categories = ["Mobile / Cloud", "AI / NLP", "Networking"];

function ProjectFigure({ project }: { project: Project }) {
  return (
    <figure>
      <div className="project-image">
        <Image
          src={project.image}
          alt={`${project.title}: ${project.caption}`}
          fill
          sizes="(max-width: 768px) 92vw, 640px"
          className={project.image.endsWith(".png") ? "project-sdn" : "project-illustration"}
        />
      </div>
      <figcaption>{project.caption}</figcaption>
    </figure>
  );
}

export default function Projects() {
  const [current, setCurrent] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (current) dialog.current?.showModal();
  }, [current]);

  const closeDialog = () => {
    dialog.current?.close();
  };

  return (
    <>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className={`project-card project-card-${index + 1}`}
            key={project.title}
          >
            <ProjectFigure project={project} />
            <div className="project-content">
              <div className="project-meta">
                <span>{categories[index]}</span>
                <span>0{index + 1}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="project-stack">
                {project.tech.slice(0, 4).map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="project-actions">
                <button type="button" className="button button-primary" onClick={() => setCurrent(project)}>
                  View details <ArrowUpRight size={17} />
                </button>
                {project.repo && (
                  <a className="icon-link" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label="View source code">
                    <Github size={18} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setCurrent(null)}
        onClick={(event) => event.target === dialog.current && closeDialog()}
        aria-labelledby="project-title"
        className="project-dialog"
      >
        {current && (
          <div className="dialog-inner">
            <div className="dialog-header">
              <p>Project details</p>
              <button type="button" aria-label="Close project details" onClick={closeDialog}>
                <X size={20} />
              </button>
            </div>
            <h2 id="project-title">{current.title}</h2>
            <ProjectFigure project={current} />
            <div className="dialog-columns">
              <div>
                <h3>The problem</h3>
                <p>{current.problem}</p>
                <h3>Key features</h3>
                <ul>
                  {current.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <div>
                <h3>How it works</h3>
                <ol>
                  {current.flow.map((step, index) => (
                    <li key={step}><span>0{index + 1}</span>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
            {current.note && <p className="project-note">{current.note}</p>}
            <div className="dialog-footer">
              <div className="project-stack">
                {current.tech.map((item) => <span key={item}>{item}</span>)}
              </div>
              {current.repo && (
                <a className="button button-secondary" href={current.repo} target="_blank" rel="noopener noreferrer">
                  <Github size={17} /> View code
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
