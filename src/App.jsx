import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile, projects } from './data';
import Indice2 from './Indice2';
import ProjectDialog from './ProjectDialog';

const pageTitle = `${profile.name} · Desarrollo frontend`;
const pageDescription = 'Bryan David Motta Bedregal, estudiante de Ingeniería de Software en Arequipa. Desarrollo frontend con React y JavaScript: proyectos web, catálogos y soluciones para negocios.';
const projectFromLocation = () => projects.find(({ id }) => window.location.hash === `#proyecto/${id}`) ?? null;

export default function App() {
  const [menu, setMenu] = useState(false);
  const [project, setProject] = useState(projectFromLocation);
  const menuButton = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    const syncLocation = () => setProject(projectFromLocation());
    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  useEffect(() => {
    document.title = project ? `${project.name} · ${profile.name}` : pageTitle;
    document.querySelector('meta[name="description"]').content = project?.description ?? pageDescription;
  }, [project]);

  function openProject(next, event) {
    if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
    event?.preventDefault();
    returnFocus.current = document.activeElement;
    window.history.pushState({ portfolioProject: true }, '', `#proyecto/${next.id}`);
    setProject(next);
  }

  function changeProject(next) {
    window.history.replaceState(window.history.state, '', `#proyecto/${next.id}`);
    setProject(next);
  }

  function closeProject() {
    if (window.history.state?.portfolioProject) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', '#proyectos');
      setProject(null);
    }
  }

  return (
    <div className="portfolio theme-indice2">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header id="inicio" className="site-header page-width" onKeyDown={(event) => {
        if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current.focus(); }
      }} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
      }}>
        <a className="wordmark" href="#inicio"><span>{profile.name}<small>Desarrollo frontend · {profile.location}</small></span></a>
        <button ref={menuButton} className="mobile-menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="main-nav" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}>{menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
        <nav id="main-nav" className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          {[['Proyectos', 'proyectos'], ['Sobre mí', 'sobre-mi'], ['Contacto', 'contacto']].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
          {profile.cv && <a href={profile.cv} download>Descargar CV</a>}
        </nav>
      </header>
      <main id="contenido" tabIndex={-1}><Indice2 onOpen={openProject} /></main>
      <footer className="site-footer page-width"><span>{profile.name}</span><span>{profile.location}</span><a href="#inicio">Volver al inicio ↑</a></footer>
      {project && <ProjectDialog project={project} onClose={closeProject} onNavigate={changeProject} returnFocus={returnFocus} />}
    </div>
  );
}
