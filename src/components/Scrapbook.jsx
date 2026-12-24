import { useEffect, useState } from 'react'
import ProfileHeadshot from '../assets/profile-headshot.png'

import BonassarLabPlot from '../assets/bonassar-lab-plot.png'
import SoftwarePortfolioPreview from '../assets/software-portfolio-preview.png'

const experienceTechnologies = {
  'CerviCheck': ['Python', 'STM32', 'GUI', 'Sensors'],
  'Center for Smart StreetScapes, Rutgers WINLAB': ['Python', 'Docker', 'LLMs', 'TLA+'],
  'Cornell Electric Vehicles': ['ROS2', 'C++', 'Zenoh', 'Linux'],
}

const experiencePapers = {
  'Center for Smart StreetScapes, Rutgers WINLAB': [
    {
      label: 'JITEdge Paper',
      href: '/papers/WINLAB_JITEdge.pdf',
    },
  ],
  'Cornell Electric Vehicles': [
    {
      label: 'Data and Telemetry Technical Paper',
      href: 'https://drive.google.com/file/d/1Zrahx10YGaEdIylWsPn1mKpA16MkqxKm/view',
    },
  ],
  'Khanjur R&D': [
    {
      label: 'SSRN White Paper',
      href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5017981',
    },
  ],
}

const stonyBrookPublicationPreviews = [
  { src: '/research/bioprinting-vasculature.png', alt: 'Bioprinting Human Vasculature Within a Collagen Gel publication preview' },
  { src: '/research/cellular-aging-mechanics.png', alt: 'Determining the Correlation Between Aging and Cellular Mechanics publication preview' },
  { src: '/research/acoustic-neuroma-disc.png', alt: 'Face Digital Image Speckle Correlation publication preview' },
  { src: '/research/wound-healing-disc.png', alt: 'Utilizing Digital Image Speckle Correlation for Wound Healing Assessment publication preview' },
]

const zealgritTechnologies = ['TypeScript', 'React', 'MongoDB', 'Firebase']

function isZealgrit(value = '') {
  const normalizedValue = value.toLowerCase().replace(/[^a-z0-9]/g, '')
  return normalizedValue.includes('zeal')
}

function getExperienceTechnologies(experience) {
  if (isZealgrit(experience.company)) return zealgritTechnologies
  return experience.technologies ?? experienceTechnologies[experience.company]
}

function getProjectTechnologies(project) {
  if (isZealgrit(`${project.title} ${project.id ?? ''}`)) {
    return zealgritTechnologies
  }

  return project.tools?.split(/[·,]/).map((tool) => tool.trim()).filter(Boolean)
}

const email = 'ss4457@cornell.edu'

function EmailCopyLink() {
  const [copyCount, setCopyCount] = useState(0)

  useEffect(() => {
    if (!copyCount) return undefined
    const timer = setTimeout(() => setCopyCount(0), 2000)
    return () => clearTimeout(timer)
  }, [copyCount])

  async function copyEmail(event) {
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(email)
      setCopyCount((count) => count + 1)
    } catch {
      // Clipboard unavailable (e.g. blocked or not HTTPS): open an email instead.
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <>
      <a href={`mailto:${email}`} onClick={copyEmail} aria-label="Copy Shreyaa's email address" title="Copy email address">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#EA4335" d="M3 5.4 12 12l9-6.6v13.1h-4V10.4l-5 3.7-5-3.7v8.1H3z" />
          <path fill="#4285F4" d="M17 10.4 21 7.5v11h-4z" />
          <path fill="#34A853" d="M3 7.5 7 10.4v8.1H3z" />
          <path fill="#FBBC04" d="M3 5.4 12 12l9-6.6V3.5L12 10 3 3.5z" />
        </svg>
      </a>
      <span className={`email-copied${copyCount ? ' is-visible' : ''}`} role="status">{copyCount ? 'Email copied!' : ''}</span>
    </>
  )
}

function TechnologyBadges({ technologies }) {
  if (!technologies?.length) return null

  return (
    <div className="technology-badges" aria-label={`Technologies: ${technologies.join(', ')}`}>
      {technologies.slice(0, 4).map((technology) => (
        <span className="technology-badges__item" key={technology}> <i aria-hidden="true" />{technology}</span>
      ))}
    </div>
  )
}

function ProjectGithubLink({ project }) {
  const icon = (
    <svg viewBox="0 0 19 19" aria-hidden="true"><path d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844" /></svg>
  )

  // No `github` field: no icon. Empty string: dimmed, unlinked icon until the URL is added.
  if (project.github === undefined) return null
  if (!project.github) {
    return <span className="project-polaroid__github project-polaroid__github--pending" aria-hidden="true">{icon}</span>
  }

  return (
    <a className="project-polaroid__github" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
      {icon}
    </a>
  )
}

function ExperiencePaperLinks({ papers }) {
  return (
    <div className="experience-note__papers" aria-label="Technical papers">
      {papers.map((paper) => <a key={paper.href} href={paper.href} target="_blank" rel="noreferrer">{paper.label}</a>)}
    </div>
  )
}

function Scrapbook({ experiences, projects, research, skillGroups, onProjectOpen, onExperienceOpen, activePage }) {
  const orderedExperiences = [...experiences].sort((first, second) => {
    const order = {
      ZealGrit: 0,
      'Center for Smart StreetScapes, Rutgers WINLAB': 1,
      'Cornell Electric Vehicles': 2,
      'Khanjur R&D': 3,
    }

    return order[first.company] - order[second.company]
  })

  return (
    <article className={`scrapbook scrapbook--${activePage}`} aria-label="Shreyaa’s portfolio scrapbook">
      <section className="scrapbook-intro" id="home">
        <div className="scrapbook-intro__copy">
          <p className="scrapbook-kicker"></p>
          <h3>About Me</h3>
          <p>
            Hey! I’m Shreyaa Sanjay, a Cornell University student studying Computer
            Science and ECE. I'm interested in embedded systems, and data transfer/processing, particularly with consumer wearable devices. A lot of my research and projects are at the intersection of hardware and software and I love exploring how tech interacts with the real world! </p>
        </div>

        <figure className="scrapbook-intro__photo">
          <span aria-hidden="true" />
          <img src={ProfileHeadshot} alt="Portrait of Shreyaa" />
          <figcaption>
            <nav className="intro-social-links" aria-label="Shreyaa's links">
              <a href="https://github.com/shreyaasanjay" target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 19 19" aria-hidden="true"><path d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844" /></svg>
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="Resume">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 2.75h8l4 4V21.25H6z" /><path d="M14 2.75v4h4M9 12h6M9 16h6" /></svg>
              </a>
              <a href="https://www.linkedin.com/in/shreyaa-sanjay-3166b2275/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.5A2.2 2.2 0 1 0 5.2 7.9a2.2 2.2 0 0 0 0-4.4ZM3.25 9.25h3.9v11.25h-3.9zm6.35 0h3.74v1.54h.05c.52-.99 1.8-2.04 3.7-2.04 3.96 0 4.69 2.6 4.69 5.98v5.77h-3.9v-5.11c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7v5.2h-3.9z" /></svg>
              </a>
              <EmailCopyLink />
            </nav>
          </figcaption>
        </figure>
      </section>

      <div className="scrapbook-spread">
        <section className="scrapbook-page experience-page" id="experience">
          <header className="section-heading">
            <span></span>
            <h2>Experience</h2>
          </header>

          <div className="experience-timeline">
            {orderedExperiences.map((experience) => (
              <article className="experience-note" key={experience.company}>
                <p className="experience-note__date">{experience.date}</p>
                <div className="experience-note__heading">
                  <h3>{experience.company}</h3>
                  <TechnologyBadges technologies={getExperienceTechnologies(experience)} />
                </div>
                <div className="experience-note__role-row">
                  <p className="experience-note__role whitespace-pre-line">{experience.role}</p>
                  {experiencePapers[experience.company]?.length && <ExperiencePaperLinks papers={experiencePapers[experience.company]} />}
                </div>
                <p>{experience.summary}</p>
                <button className="experience-note__more" type="button" onClick={() => onExperienceOpen(experience)}>Learn more</button>
              </article>
            ))}
          </div>
        </section>

        <section className="scrapbook-page projects-page" id="projects">
          <header className="section-heading">
            <span></span>
            <h2>Projects</h2>
          </header>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-polaroid project-polaroid--${project.accent}`}
                key={project.id}
              >
                <span className="project-polaroid__image" aria-hidden="true">
                {project.image ? (
                  <img src={project.image} alt="" />
                ) : project.id === 'bonassar-lab-gui' ? (
                    <img src={BonassarLabPlot} alt="" />
                  ) : project.id === 'software portfolio' ? (
                    <img src={SoftwarePortfolioPreview} alt="" />
                  ) : (
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  )}
                </span>
                <span className="project-polaroid__category">{project.category}</span>
                <div className="project-polaroid__heading">
                  <strong>{project.title}</strong>
                  <TechnologyBadges technologies={getProjectTechnologies(project)} />
                </div>
                <span>{project.description}</span>
                <div className="project-polaroid__footer">
                  <button
                    className="project-polaroid__open"
                    type="button"
                    aria-label={`Click for more information about ${project.title}`}
                    onClick={() => onProjectOpen(project)}
                  >
                    <em>Click for more information →</em>
                  </button>
                  <ProjectGithubLink project={project} />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      
      <section className="research-notes" id="research">
        <header className="section-heading">
          <span></span>
          <h2>Research</h2>
        </header>

        <div className="research-notes__grid">
          {research.map((item, index) => (
            <article className="research-note" key={item.lab}>
              <span className="research-note__index">0{index + 1}</span>
              <p className="research-note__focus">{item.focus}</p>
              <h3>{item.lab}</h3>
              <p className="research-note__role">{item.role}</p>
              <p className="research-note__date">{item.date}</p>
              <p className="research-note__summary">{item.summary}</p>
              {item.lab.includes('Stonybrook') && (
                <>
                  <p className="research-publication-note">Click on the pictures to view the abstracts.</p>
                  <div className="research-publication-previews" aria-label="MRS publication previews">
                    {stonyBrookPublicationPreviews.map((preview, index) => {
                      const href = item.attachments[index]?.href
                      const image = <img src={preview.src} alt={preview.alt} />

                      return href ? (
                        <a key={preview.src} href={href} target="_blank" rel="noreferrer">{image}</a>
                      ) : image
                    })}
                  </div>
                </>
              )}
                {item.lab.includes('Bonassar') && item.attachments[0]?.href && (
                  <>
                    <p className="research-publication-note">Click on the picture to visit the lab website.</p>
                    <div className="research-publication-previews research-publication-previews--single">
                      <a
                        href={item.attachments[0].href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Visit the Bonassar Research Group website"
                      >
                        <img
                          src="/research/bonassar-lab.png"
                          alt="Bonassar Research Group website preview"
                        />
                      </a>
                    </div>
                  </>
                )}
              {item.lab.includes('NASA SEES') && item.attachments[0]?.href && (
                <>
                  <p className="research-publication-note">Click on the picture to view the abstract.</p>
                  <div className="research-publication-previews research-publication-previews--single" aria-label="NASA SEES publication preview">
                      <a
                        href="https://www.iomcworld.com/open-access/comparing-air-quality-in-coastal-and-inland-areas-a-case-study-in-long-island-and-albany-ny-and-a-deeper-look-onto-the-e.pdf"
                        target="_blank"
                        rel="noreferrer"
                      >
                      <img src="/research/nasa-sees-air-quality.png" alt="NASA SEES air quality publication preview" />
                    </a>
                  </div>
                </>
              )}
              <div className="research-note__attachments" aria-label={`${item.lab} attachments`}>
                {item.attachments.filter((attachment) => attachment.label).map((attachment) =>
                  attachment.href ? (
                    <a
                      key={attachment.label}
                      href={attachment.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {attachment.label} <b>↗</b>
                    </a>
                  ) : (
                    <span key={attachment.label}>{attachment.label} <b>↗</b></span>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="skills-strip" id="skills">
        <header className="section-heading">
          <span></span>
          <h2>Skills</h2>
        </header>
        <div className="skill-list">
          {skillGroups.map((group) => (
            <article className="skill-list__group" key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

    </article>
  )
}

export default Scrapbook







