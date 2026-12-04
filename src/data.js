export const profile = {
    name: 'Bryan David Motta Bedregal',
    location: 'Arequipa, Perú',
    email: '06122001bran@gmail.com',
    github: 'https://github.com/BryanMotta-Ulasalle',
    linkedin: 'https://www.linkedin.com/in/bryan-motta-bedregal-3ab7a2411',
    university: 'Universidad La Salle – Arequipa',
    educationDates: '2023 – Actualidad',
    cycle: 'VIII ciclo',
    cv: null,
};
const captureSizes = {
    desktop: [1425, 891],
    mobile: [375, 812]
};
const common = ['React', 'JavaScript', 'Vite'];
export const projects = [{
        id: 'angeles',
        name: 'Florería Ángeles',
        category: 'commercial',
        sector: 'Florería',
        description: 'Catálogo web para explorar arreglos y preparar una consulta personalizada por WhatsApp.',
        technologies: [...common, 'CSS', 'Google Sheets'],
        features: ['Búsqueda y categorías', 'Pedido personalizado', 'Consulta por WhatsApp'],
        need: 'Presentar los arreglos de una florería de Arequipa y facilitar el paso de la exploración a la conversación con el negocio.',
        solution: 'Un catálogo navegable con categorías, búsqueda y fichas de producto. El visitante reúne arreglos, indica sus preferencias y revisa un mensaje antes de continuar por WhatsApp.',
        decisions: ['Contenido separado de la interfaz, cargado desde Google Sheets en formato CSV.', 'Respaldo local y actualización periódica para tolerar fallos de la fuente remota.', 'Imágenes locales o de Cloudinary; confirmación de disponibilidad y entrega a cargo del negocio.'],
        url: 'https://angeles-flores-detalles.pages.dev/',
        imageNote: 'El sitio incluye imágenes de producto referenciales recreadas con IA.'
    },
    {
        id: 'anthalis',
        name: 'Florería Anthalis',
        category: 'commercial',
        sector: 'Florería',
        description: 'Colecciones florales con búsqueda de arreglos y preparación de pedidos para consulta por WhatsApp.',
        technologies: [...common, 'Tailwind CSS', 'Google Sheets'],
        features: ['Filtros por colección', 'Cantidades y dedicatorias', 'Vista previa del mensaje'],
        need: 'Organizar la oferta floral por colecciones y ayudar a encontrar y personalizar un detalle para cada ocasión.',
        solution: 'Una presentación por colecciones conectada a un catálogo con búsqueda y ordenación. El pedido reúne cantidades, fecha, modalidad de entrega, dedicatoria y preferencias.',
        decisions: ['Datos remotos con respaldo local si la conexión o la validación fallan.', 'Precios no confirmados como «Por cotizar», fuera del subtotal conocido.', 'Diálogo nativo para revisar el pedido y su mensaje antes de abrir WhatsApp.'],
        url: 'https://anthalis.pages.dev/',
        imageNote: 'El sitio incluye imágenes de producto referenciales recreadas con IA.'
    },
    {
        id: 'pasteleria',
        name: 'Miga · Pastelería',
        category: 'demo',
        sector: 'Gastronomía',
        description: 'Catálogo de pastelería con presentaciones, variantes y tortas personalizadas por cotizar.',
        technologies: [...common, 'Tailwind CSS', 'Google Sheets'],
        features: ['Filtros y variantes', 'Tortas personalizadas', 'Pedido durante la sesión'],
        need: 'Explorar cómo una pastelería puede presentar sus productos y recibir solicitudes con el detalle necesario para cotizarlas.',
        solution: 'Catálogo filtrable con tamaños y precios por presentación, selección de productos y una sección para describir tortas personalizadas. El pedido prepara una consulta por WhatsApp.',
        decisions: ['Artículos personalizados sin precio supuesto, separados del subtotal.', 'Pedido conservado en sessionStorage y contenido CSV con respaldo local.', 'Páginas HTML de productos y categorías generadas al compilar, con metadatos y datos estructurados.'],
        url: null
    },
    {
        id: 'desayunos',
        name: 'Alba · Desayunos',
        category: 'demo',
        sector: 'Gastronomía',
        description: 'Desayunos por ocasión, con búsqueda y preparación de un pedido con dedicatoria y preferencias.',
        technologies: [...common, 'Tailwind CSS', 'Google Sheets'],
        features: ['Catálogo por ocasión', 'Búsqueda y ordenación', 'Formulario de pedido'],
        need: 'Facilitar la elección de un desayuno y reunir las preferencias del cliente antes de consultar la entrega.',
        solution: 'Catálogo que muestra el contenido de cada opción y permite buscar, filtrar, ajustar cantidades y revisar un pedido con sus preferencias antes de continuar por WhatsApp.',
        decisions: ['Validación del formulario y vista previa del mensaje.', 'Contenido remoto con respaldo local y pedido conservado durante la sesión.', 'Páginas de producto y categoría generadas como HTML con metadatos propios.'],
        url: null
    },
    {
        id: 'muebleria',
        name: 'Veta · Mueblería',
        category: 'demo',
        sector: 'Mobiliario',
        description: 'Muebles con medidas y materiales visibles, selección de modelos y solicitud de cotización.',
        technologies: [...common, 'Tailwind CSS', 'Google Sheets'],
        features: ['Fichas con medidas', 'Variantes por cotizar', 'Resumen de cotización'],
        need: 'Reducir las dudas sobre las características de un mueble antes de solicitar una cotización.',
        solution: 'Catálogo con búsqueda, filtros y fichas con medidas, material y acabado. Una cotización reúne modelos, cantidades y preferencias para consultar por WhatsApp.',
        decisions: ['Las adaptaciones de medidas o materiales pasan a «Por cotizar».', 'Separación entre subtotal conocido y artículos pendientes de cotización.', 'Contenido CSV con respaldo y páginas HTML de producto generadas durante la compilación.'],
        url: null
    },
].map(project => ({
    ...project,
    screenshot: `/proyectos/${project.id}/escritorio-hero.webp`,
    thumbnail: `/proyectos/${project.id}/portada-800.webp`,
    thumbnailSmall: `/proyectos/${project.id}/portada-480.webp`,
    gallery: ['escritorio-catalogo', 'movil-hero', 'movil-catalogo'].map(view => ({
        src: `/proyectos/${project.id}/${view}.webp`,
        label: {
            'escritorio-catalogo': 'Catálogo en escritorio',
            'movil-hero': 'Inicio en móvil',
            'movil-catalogo': 'Catálogo en móvil'
        } [view],
        mobile: view.startsWith('movil'),
        width: captureSizes[view.startsWith('movil') ? 'mobile' : 'desktop'][0],
        height: captureSizes[view.startsWith('movil') ? 'mobile' : 'desktop'][1],
    })),
}));