import { useEffect, useRef } from 'react';
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from './data';

export default function ProjectDialog({ project, onClose, onNavigate, returnFocus }) {
  const ref = useRef(null);
  const title = useRef(null);
  const currentProjectId = useRef(project.id);
  const index = projects.findIndex(({ id }) => id === project.id);

  useEffect(() => {
    const dialog = ref.current;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      const target = returnFocus.current ?? document.querySelector(`.i2-project-actions a[href="#proyecto/${currentProjectId.current}"]`);
      target?.focus({ preventScroll: Boolean(returnFocus.current) });
    };
  }, [returnFocus]);

  useEffect(() => {
    currentProjectId.current = project.id;
    ref.current.scrollTop = 0;
    title.current.focus({ preventScroll: true });
  }, [project.id]);

  function containFocus(event) {
    if (event.key !== 'Tab') return;
    const controls = [...ref.current.querySelectorAll('button:not(:disabled), a[href]')];
    const first = controls[0], last = controls.at(-1);
    const atTitle = document.activeElement === title.current;
    if (event.shiftKey && (document.activeElement === first || atTitle)) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || atTitle)) {
      event.preventDefault(); first.focus();
    }
  }

  return (
    <dialog ref={ref} className="project-dialog" aria-labelledby="project-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={containFocus} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const box = ref.current.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose();
    }}>
      <div className="project-dialog-bar">
        <span>{project.category === 'commercial' ? 'Proyecto comercial' : 'Demostración comercial'} <small>{index + 1} / {projects.length}</small></span>
        <div className="dialog-controls">
          <button disabled={index === 0} onClick={() => onNavigate(projects[index - 1])} aria-label="Proyecto anterior"><ArrowLeft aria-hidden="true" size={19} /></button>
          <button disabled={index === projects.length - 1} onClick={() => onNavigate(projects[index + 1])} aria-label="Proyecto siguiente"><ArrowRight aria-hidden="true" size={19} /></button>
          <button onClick={onClose} aria-label="Cerrar ficha"><X aria-hidden="true" /></button>
        </div>
      </div>
      <div className="project-dialog-content">
        <p className="i2-eyebrow">{project.sector}</p>
        <h2 id="project-title" ref={title} tabIndex={-1}>{project.name}</h2>
        <p className="dialog-intro">{project.description}</p>
        <img className="dialog-cover" src={project.screenshot} alt={`Portada de ${project.name}`} width="1425" height="891" decoding="async" />
        <div className="dialog-copy">
          <section><h3>La necesidad</h3><p>{project.need}</p></section>
          <section><h3>La solución</h3><p>{project.solution}</p></section>
          <section><h3>Funcionalidades</h3><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul></section>
          <section><h3>Decisiones técnicas</h3><ul>{project.decisions.map(item => <li key={item}>{item}</li>)}</ul></section>
          <section><h3>Tecnologías del proyecto</h3><p>{project.technologies.join(' · ')}</p></section>
        </div>
        <div className="dialog-gallery">{project.gallery.map(img => <figure className={img.mobile ? 'mobile-capture' : ''} key={img.src}><img src={img.src} alt={`${img.label} de ${project.name}`} loading="lazy" decoding="async" width={img.width} height={img.height} /><figcaption>{img.label}</figcaption></figure>)}</div>
        {project.imageNote && <p className="image-note">{project.imageNote}</p>}
        <p className="image-note">{project.category === 'demo' ? 'Marca, precios y condiciones ficticios de demostración. ' : ''}La web prepara consultas; el negocio confirma disponibilidad, importe y entrega. No procesa pagos.</p>
        {project.url && <a className="i2-button" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar web de ${project.name} (nueva pestaña)`}>Visitar web <ArrowUpRight aria-hidden="true" size={18} /></a>}
      </div>
    </dialog>
  );
}
