import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import AccentText from '../shared/AccentText.jsx'
import SectionBadge from '../shared/SectionBadge.jsx'
import Conversation from './Conversation.jsx'
import { conversations } from './conversations.js'
import './FaqChat.css'

export default function FaqChat() {
  const [selectedId, setSelectedId] = useState()
  const [sectionRef, inView] = useInView()
  // Starts the messages separately, once the conversation itself is on screen.
  const [threadRef, threadInView] = useInView(0.25)
  const isMobile = useMediaQuery('(max-width: 639px)')
  // Until a visitor chooses, wider screens show the first reply and mobile starts closed.
  const defaultId = isMobile ? null : conversations[0].id
  const openId = selectedId === undefined ? defaultId : selectedId

  return (
    <section
      ref={sectionRef}
      className={`faq-chat${inView ? ' faq-chat--visible' : ''}`}
      id="faq"
      aria-labelledby="faq-chat-title"
    >
      <div className="faq-chat__inner">
        <div className="faq-chat__panel">
          <header className="faq-chat__header">
            <SectionBadge>FAQ</SectionBadge>
            <h2 className="faq-chat__title" id="faq-chat-title">
              Good questions. <AccentText>Clear answers.</AccentText>
            </h2>
            <p className="faq-chat__intro">Choose a question to see our reply.</p>
          </header>

          <ul ref={threadRef} className={`faq-chat__thread${threadInView ? ' faq-chat__thread--visible' : ''}`}>
            {conversations.map((conversation, index) => (
              <Conversation
                key={conversation.id}
                conversation={conversation}
                order={index}
                isOpen={conversation.id === openId}
                onToggle={() => setSelectedId(conversation.id === openId ? null : conversation.id)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
