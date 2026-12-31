export default function FaqItem({ item, isOpen, onToggle }) {
  const { id, question, answer } = item
  const buttonId = `faq-question-${id}`
  const panelId = `faq-answer-${id}`

  return (
    <li className={`faq-item${isOpen ? ' faq-item--open' : ''}`}>
      <h3 className="faq-item__heading">
        <button
          className="faq-item__button"
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {question}
          <span className="faq-item__icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-item__panel" id={panelId} role="region" aria-labelledby={buttonId}>
        <div className="faq-item__clip">
          <p className="faq-item__answer">{answer}</p>
        </div>
      </div>
    </li>
  )
}
