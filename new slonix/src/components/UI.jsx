import { useEffect, useRef } from 'react'
export function Arrow() { return <span aria-hidden="true">↗</span> }
export function Wordmark() { return <span className="brand-lockup"><img src="/images/slonix-logo.png" alt="" width="72" height="72"/><span>SLONIX <small>SOLUTIONS</small></span></span> }
export function SectionHeading({label,title,text,children,heading: Heading = 'h2'}) { return <div className="section-heading"><div>{label && <p className="eyebrow">{label}</p>}<Heading className={Heading === 'h1' ? 'section-title' : undefined}>{title}</Heading>{text && <p className="section-description">{text}</p>}</div>{children}</div> }
export function Modal({content,onClose}) {
 const ref=useRef(null)
 useEffect(()=>{const dialog=ref.current, previous=document.activeElement;dialog.showModal();const overflow=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{dialog.close();document.body.style.overflow=overflow;previous?.focus()}},[])
 return <dialog className="insight-dialog" ref={ref} aria-labelledby="modal-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
   <div className="modal-content">
     <button className="close-button" type="button" onClick={onClose} aria-label="Close guide">×</button>
     <p className="eyebrow">{content.category}</p>
     <h2 id="modal-title">{content.title}</h2>
     <p>{content.summary}</p>
     <ul>{content.body.map(point => <li key={point}>{point}</li>)}</ul>
     {content.source && <p><a className="insight-source" href={content.source.url} target="_blank" rel="noopener noreferrer">{content.source.label}</a></p>}
     <a className="button primary" href={content.service ? `/?service=${content.service}#project-enquiry` : '/#project-enquiry'} onClick={onClose}>Discuss your project</a>
   </div>
 </dialog>
}
