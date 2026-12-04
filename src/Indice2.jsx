import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { profile, projects } from "./data";

const commercial = projects.filter((project) => project.category === "commercial");
const demos = projects.filter((project) => project.category === "demo");

function Capture({ project, compact = false, priority = false }) {
 return <figure className={`i2-capture ${compact ? 'is-compact' : ''}`}><img src={project.screenshot} alt={`Portada de ${project.name}`} srcSet={`${project.thumbnailSmall} 480w, ${project.thumbnail} 800w, ${project.screenshot} 1425w`} sizes={compact ? "(max-width: 760px) calc(100vw - 40px), (max-width: 900px) 42vw, 400px" : "(max-width: 900px) calc(100vw - 40px), 750px"} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" width="1425" height="891" /></figure>;
}

function ProjectActions({ project, onOpen }) {
  return (
    <div className="i2-project-actions">
      <a className="i2-link" href={`#proyecto/${project.id}`} onClick={(event) => onOpen(project, event)} aria-label={`Ver ficha de ${project.name}`}>
        Ver ficha <ArrowUpRight aria-hidden="true" size={18} />
      </a>
      {project.url ? (
        <a className="i2-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visitar web de ${project.name} (nueva pestaña)`}>Visitar web <ArrowUpRight aria-hidden="true" size={18} /></a>
      ) : null}
    </div>
  );
}

function SectionTitle({ number, label, children, note }) {
  return (
    <div className="i2-section-heading">
      <div><p className="i2-eyebrow"><span>{number}</span>{label}</p><h2>{children}</h2></div>
      {note && <p className="i2-heading-note">{note}</p>}
    </div>
  );
}

export default function Indice2({ onOpen }) {
  return (
    <div className="i2">
      <section className="i2-hero page-width" aria-labelledby="i2-title">
        <p className="i2-eyebrow"><span className="i2-blue-line" />Estudiante de Ingeniería de Software</p>
        <div className="i2-hero-grid">
          <div>
            <h1 id="i2-title">Desarrollo ideas.<br />Construyo <em>soluciones.</em></h1>
            <p className="i2-intro">Estudio en la Universidad La Salle de Arequipa y desarrollo interfaces web con React y JavaScript. En mis proyectos, transformo catálogos de negocios en experiencias de consulta y pedido.</p>
            <p className="hero-availability">Busco oportunidades laborales y prácticas preprofesionales.</p><div className="i2-hero-actions">
              <a className="i2-button" href="#proyectos">Ver mi trabajo <ArrowDown aria-hidden="true" size={17} /></a>
              <a className="i2-link" href="#contacto">Contactar <ArrowUpRight aria-hidden="true" size={17} /></a>
            </div>
          </div>
          <aside className="i2-contents" aria-label="En este portafolio">
            <p className="i2-eyebrow">En este portafolio</p>
            <a href="#proyectos"><span>01</span><strong>Proyectos comerciales</strong><ArrowDown aria-hidden="true" size={15} /></a>
            <a href="#demostraciones"><span>02</span><strong>Demostraciones</strong><ArrowDown aria-hidden="true" size={15} /></a>
            <a href="#sobre-mi"><span>03</span><strong>Perfil y formación</strong><ArrowDown aria-hidden="true" size={15} /></a>
            <p className="i2-contents-note">De lo que estudio<br />a lo que <em>construyo.</em></p>
          </aside>
        </div>
      </section>

      <section id="proyectos" className="i2-work page-width" aria-labelledby="i2-work-title">
        <SectionTitle number="01" label="Proyectos comerciales" note="Dos florerías. Una selección de mi trabajo de desarrollo web."><span id="i2-work-title">Trabajo <em>seleccionado.</em></span></SectionTitle>
        <div className="i2-projects">
          {commercial.map((project, index) => (
            <article className="i2-project" key={project.id}>
              <a className="i2-image-button" href={`#proyecto/${project.id}`} onClick={(event) => onOpen(project, event)} aria-label={`Abrir proyecto ${project.name}`}><Capture project={project} priority={index === 0} /></a>
              <div className="i2-project-info">
                <p className="i2-project-type"><span>0{index + 1}</span>Proyecto comercial · {project.sector}</p>
                <h3>{project.name}</h3>
                <p className="i2-project-description">{project.description}</p>
                <dl className="i2-project-facts">
                  <div><dt>Tecnologías</dt><dd>{project.technologies.join(" · ")}</dd></div>
                  <div><dt>Funcionalidades</dt><dd>{project.features.join(" · ")}</dd></div>
                </dl>
                <ProjectActions project={project} onOpen={onOpen} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="demostraciones" className="i2-demos-wrap" aria-labelledby="i2-demos-title">
        <div className="page-width">
          <SectionTitle number="02" label="Demostraciones" note="Tres marcas ficticias para explorar catálogos, variantes de producto y solicitudes de cotización."><span id="i2-demos-title">Otros contextos.<br /><em>La misma curiosidad.</em></span></SectionTitle>
          <div className="i2-demo-grid">
            {demos.map((project) => (
              <article className="i2-demo" key={project.id}>
                <a className="i2-image-button" href={`#proyecto/${project.id}`} onClick={(event) => onOpen(project, event)} aria-label={`Abrir demostración ${project.name}`}><Capture project={project} compact /></a>
                <p className="i2-project-type">Demostración · {project.sector}</p>
                <h3>{project.name}</h3>
                <p className="demo-description">{project.description}</p><p className="demo-technologies">{project.technologies.slice(0,4).join(" · ")}</p>
                <ProjectActions project={project} onOpen={onOpen} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="i2-about page-width" aria-labelledby="i2-about-title">
        <div className="i2-about-copy">
          <p className="i2-eyebrow"><span>03</span>Sobre mí</p>
          <h2 id="i2-about-title">En formación.<br /><em>En construcción.</em></h2>
          <p>He desarrollado páginas para negocios independientes con catálogos que se actualizan desde hojas de cálculo y consultas por WhatsApp. Me interesa que cada interfaz ayude al cliente a encontrar lo que necesita y comunicárselo al negocio.</p>
          <p>Utilizo agentes de inteligencia artificial como apoyo en el diseño y desarrollo. Sigo fortaleciendo mis conocimientos de frontend y busco aprender junto a un equipo de desarrollo de software.</p>
          {profile.cv && <a className="i2-link" href={profile.cv} download>Descargar CV <Download aria-hidden="true" size={17}/></a>}
        </div>
        <div className="i2-profile-details">
          <div className="i2-detail-block">
            <p className="i2-eyebrow">Conocimientos actuales</p>
            <div className="i2-skill"><strong>JavaScript</strong><span>Lenguaje de desarrollo</span></div>
            <div className="i2-skill"><strong>React</strong><span>Desarrollo de interfaces web</span></div>
          </div>
          <div className="i2-detail-block">
            <p className="i2-eyebrow">Formación académica</p>
            <h3>Ingeniería de Software</h3>
            <p>{profile.university}</p>
            <small>{profile.educationDates} · {profile.cycle}</small>
          </div>
          <div className="i2-opportunity"><span className="i2-blue-line" /><p>En búsqueda de oportunidades laborales<br />y prácticas preprofesionales.</p></div>
        </div>
      </section>

      <section id="contacto" className="i2-contact" aria-labelledby="i2-contact-title">
        <div className="page-width">
          <div className="i2-contact-top">
            <div><p className="i2-eyebrow"><span>04</span>Contacto</p><h2 id="i2-contact-title">Mi próximo paso,<br /><em>en equipo.</em></h2></div>
            <p>¿Una oportunidad de desarrollo frontend?<br />Aquí podrás encontrarme.</p>
          </div>
          <div className="i2-contact-grid">
            {[["Correo electrónico", profile.email, profile.email && `mailto:${profile.email}`], ["GitHub", "BryanMotta-Ulasalle", profile.github], ["LinkedIn", "Bryan David Motta Bedregal", profile.linkedin]].map(([label, value, href]) => (
              <div className="i2-contact-item" key={label}><span>{label}</span><a href={href}>{value}<ArrowUpRight aria-hidden="true" size={19} /></a></div>
            ))}
          </div>
          {profile.cv && <div className="i2-cv"><div><strong>Currículum vitae</strong><p>Formación, conocimientos y proyectos.</p></div><a className="i2-button" href={profile.cv} download>Descargar CV <Download aria-hidden="true" size={17}/></a></div>}
        </div>
      </section>
    </div>
  );
}
