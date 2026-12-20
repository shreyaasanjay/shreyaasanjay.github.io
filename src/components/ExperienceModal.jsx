import { useEffect } from 'react'

function ExperienceModal({ experience, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="project-modal experience-modal" role="presentation" onMouseDown={onClose}>
      <article
        className="project-modal__paper"
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="project-modal__close" type="button" onClick={onClose} aria-label="Close experience details" autoFocus>×</button>
        <p className="scrapbook-kicker">Experience</p>
        <h2 id="experience-modal-title">{experience.company}</h2>
        <p className="project-modal__category">{experience.role} · {experience.date}</p>
        {experience.images?.length > 0 && (
          <div className="experience-modal__images">
            {experience.images.map((image) => <img key={image.src} src={image.src} alt={image.alt ?? ''} />)}
          </div>
        )}
        <p className="experience-modal__details">{experience.description}</p>
      </article>
    </div>
  )
}

export default ExperienceModal
