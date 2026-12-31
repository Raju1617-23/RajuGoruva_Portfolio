"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Braces,
  BriefcaseBusiness,
  Database,
  Download,
  Eye,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  Network,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import Nav from "./Nav";
import Projects from "./Projects";
import Contact from "./Contact";
import { certifications, education, profile, skills } from "@/data/portfolio";

const skillIcons = [
  Braces,
  Globe2,
  Database,
  Terminal,
  Wrench,
  BrainCircuit,
  Network,
  BriefcaseBusiness,
];

const socialLinks = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "LeetCode", href: profile.leetcode, Icon: Braces },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.65 },
};

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div {...reveal} className="section-heading">
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}

export default function Portfolio({ hasPhoto }: { hasPhoto: boolean }) {
  const [mouse, setMouse] = useState({ x: 50, y: 35 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const updateMouse = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", updateMouse, { passive: true });
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="site-shell"
        style={{ "--mouse-x": `${mouse.x}%`, "--mouse-y": `${mouse.y}%` } as React.CSSProperties}
      >
        <div className="ambient-grid" aria-hidden="true" />
        <Nav />

        <main>
          <section id="home" className="hero section-shell">
            <div className="hero-copy">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="availability"
              >
                <span className="status-dot" />
                Open to software engineering opportunities
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.55 }}
                className="hero-kicker"
              >
                Hello, I&apos;m
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.65 }}
              >
                Raju <span>Goruva.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.65 }}
                className="hero-headline"
              >
                Building digital experiences <em>through code.</em>
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.65 }}
                className="hero-description"
              >
                Computer Science graduate passionate about Java, full-stack development,
                problem-solving and building practical software applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.55 }}
                className="hero-actions"
              >
                <a className="button button-primary" href="#projects">
                  View projects <ArrowUpRight size={18} />
                </a>
                <a className="button button-secondary" href={profile.resume} download>
                  <Download size={18} /> Download resume
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.48, duration: 0.5 }}
                className="hero-socials"
              >
                {socialLinks.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon size={18} />
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, x: 24 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.18, duration: 0.85 }}
              className="portrait-wrap"
            >
              <div className="portrait-orbit orbit-one" />
              <div className="portrait-orbit orbit-two" />
              <div className="portrait-frame">
                {hasPhoto ? (
                  <Image
                    src="/profile.jpg"
                    alt={`Professional portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 86vw, 420px"
                    className="portrait-image"
                  />
                ) : (
                  <div className="portrait-fallback">RG</div>
                )}
                <div className="portrait-shade" />
              </div>
              <div className="portrait-tag">
                <Braces size={16} />
                <span>Java & Full-Stack</span>
              </div>
            </motion.div>

            <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
              <span>Explore</span>
              <ArrowDown size={17} />
            </a>
          </section>

          <section id="about" className="section section-shell">
            <SectionTitle
              eyebrow="01 / About"
              title="Turning curiosity into working software."
              description="A grounded introduction to the engineer behind the projects."
            />
            <div className="about-grid">
              <motion.div {...reveal} className="about-story glass-card">
                {profile.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </motion.div>
              <motion.div {...reveal} className="about-facts">
                <div className="fact-card">
                  <GraduationCap />
                  <div>
                    <span>Education</span>
                    <strong>B.Tech, CSE</strong>
                    <small>Anurag University · 2026</small>
                  </div>
                </div>
                <div className="fact-card">
                  <Award />
                  <div>
                    <span>CGPA</span>
                    <strong>8.86</strong>
                    <small>Computer Science & Engineering</small>
                  </div>
                </div>
                <div className="fact-card">
                  <Braces />
                  <div>
                    <span>Problem solving</span>
                    <strong>123 LeetCode</strong>
                    <small>55 Easy · 61 Medium · 7 Hard</small>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section id="skills" className="section section-shell">
            <SectionTitle
              eyebrow="02 / Expertise"
              title="A focused, versatile technical toolkit."
              description="Languages, frameworks and concepts used across academic and personal work."
            />
            <div className="skills-grid">
              {Object.entries(skills).map(([group, list], index) => {
                const Icon = skillIcons[index] ?? Wrench;
                return (
                  <motion.article
                    {...reveal}
                    transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
                    className="skill-card"
                    key={group}
                  >
                    <div className="skill-icon"><Icon size={21} /></div>
                    <h3>{group}</h3>
                    <div className="skill-tags">
                      {list.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <section id="projects" className="section section-shell">
            <SectionTitle
              eyebrow="03 / Selected work"
              title="Projects built to solve real problems."
              description="Three practical systems spanning mobile, AI and software-defined networking."
            />
            <Projects />
          </section>

          <section id="education" className="section section-shell">
            <SectionTitle
              eyebrow="04 / Journey"
              title="Education and continuous growth."
            />
            <motion.div {...reveal} className="timeline">
              {education.map(([years, school, course, score], index) => (
                <article className="timeline-item" key={school}>
                  <div className="timeline-marker">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="timeline-card glass-card">
                    <p>{years}</p>
                    <h3>{course}</h3>
                    <h4>{school}</h4>
                    <span className="timeline-score">{score}</span>
                  </div>
                </article>
              ))}
            </motion.div>
          </section>

          <section id="certifications" className="section section-shell">
            <SectionTitle
              eyebrow="05 / Credentials"
              title="Learning, recognition and achievement."
            />
            <div className="cert-grid">
              {certifications.map(([name, by], index) => (
                <motion.article
                  {...reveal}
                  transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
                  className="cert-card"
                  key={name}
                >
                  <div className="cert-mark"><Award size={20} /></div>
                  <div>
                    <p>{by}</p>
                    <h3>{name}</h3>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div {...reveal} className="profiles-heading">
              <p className="eyebrow"><span />Coding profiles</p>
              <h3>Find my work and problem-solving journey.</h3>
            </motion.div>
            <div className="profile-grid">
              {socialLinks.map(({ label, href, Icon }) => (
                <a className="profile-card" href={href} target="_blank" rel="noopener noreferrer" key={label}>
                  <div className="profile-icon"><Icon size={22} /></div>
                  <div>
                    <span>Profile</span>
                    <h3>{label}</h3>
                  </div>
                  <ArrowUpRight className="profile-arrow" size={20} />
                </a>
              ))}
            </div>
          </section>

          <section id="resume" className="section section-shell">
            <SectionTitle
              eyebrow="06 / Resume"
              title="The complete professional snapshot."
              description="Skills, education, projects and experience in one concise document."
            />
            <motion.div {...reveal} className="resume-grid">
              <div className="resume-preview">
                <div className="window-bar"><span /><span /><span /></div>
                <iframe src={`${profile.resume}#view=FitH`} title="Raju Goruva resume PDF preview" />
                <div className="resume-fallback">
                  <Eye size={22} />
                  <span>PDF preview</span>
                </div>
              </div>
              <div className="resume-copy glass-card">
                <p className="resume-label">Raju Goruva · Resume</p>
                <h3>Computer Science graduate seeking software engineering opportunities.</h3>
                <ul>
                  <li><Sparkles size={16} /> Java, DSA and OOP foundations</li>
                  <li><Sparkles size={16} /> React.js and Spring Boot development</li>
                  <li><Sparkles size={16} /> Python, SQL and applied ML/NLP</li>
                </ul>
                <div className="resume-actions">
                  <a className="button button-primary" href={profile.resume} target="_blank" rel="noopener noreferrer">
                    <Eye size={18} /> View PDF
                  </a>
                  <a className="button button-secondary" href={profile.resume} download>
                    <Download size={18} /> Download
                  </a>
                </div>
              </div>
            </motion.div>
          </section>

          <section id="contact" className="section section-shell contact-section">
            <SectionTitle
              eyebrow="07 / Contact"
              title="Let&apos;s build something meaningful."
              description="Have an opportunity or an idea in mind? I&apos;d be glad to hear about it."
            />
            <div className="contact-grid">
              <motion.div {...reveal} className="contact-copy glass-card">
                <p className="contact-intro">
                  I&apos;m interested in software engineering roles and practical project collaborations.
                </p>
                <a className="email-link" href={`mailto:${profile.email}`}>
                  <Mail size={19} />
                  {profile.email}
                  <ArrowUpRight size={17} />
                </a>
                <div className="contact-socials">
                  {socialLinks.map(({ label, href, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
                <div className="availability-card">
                  <span className="status-dot" />
                  <div>
                    <strong>Open to opportunities</strong>
                    <small>Based in Hyderabad, India</small>
                  </div>
                </div>
              </motion.div>
              <motion.div {...reveal}><Contact /></motion.div>
            </div>
          </section>
        </main>

        <footer className="footer section-shell">
          <a href="#home" className="footer-brand">RG<span>.</span></a>
          <p>© {new Date().getFullYear()} Raju Goruva</p>
          <a href="#home">Back to top <ArrowUpRight size={15} /></a>
        </footer>
      </div>
    </MotionConfig>
  );
}
