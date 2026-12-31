export default function Conversation({ conversation, order, isOpen, onToggle }) {
  const { id, question, replies } = conversation
  const questionId = `faq-chat-question-${id}`
  const repliesId = `faq-chat-replies-${id}`

  return (
    <li className={`conversation${isOpen ? ' conversation--open' : ''}`} style={{ '--order': order }}>
      <h3 className="conversation__heading">
        <button
          className="conversation__question"
          id={questionId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={repliesId}
          onClick={onToggle}
        >
          {question}
          <span className="conversation__icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="conversation__panel" id={repliesId} role="region" aria-labelledby={questionId}>
        <div className="conversation__replies">
          {replies.map((reply) => (
            <p key={reply} className="conversation__reply">
              {reply}
            </p>
          ))}
        </div>
      </div>
    </li>
  )
}
