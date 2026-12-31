import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import FaqItem from './FaqItem.jsx'
import { faqs } from './faqs.js'
import './Faq.css'

export default function Faq() {
  const [openId, setOpenId] = useState(null)
  const [sectionRef, inView] = useInView()

  return (
    <section ref={sectionRef} className={`faq${inView ? ' faq--visible' : ''}`} id="faq" aria-labelledby="faq-title">
      <div className="faq__inner">
        <header className="faq__header">
          <h2 className="faq__title" id="faq-title">
            Frequently Asked <span>Questions</span>
          </h2>
          <p className="faq__intro">Clear answers about how we work, from the first audit to launch.</p>
        </header>

        <ul className="faq__list">
          {faqs.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={item.id === openId}
              onToggle={() => setOpenId(item.id === openId ? null : item.id)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
