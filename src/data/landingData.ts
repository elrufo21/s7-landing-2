export interface DemoCard {
  image: string;
  title: string;
  multipageUrl: string;
  onepageUrl: string;
}

export interface PluginItem {
  icon: string;
  title: string;
}

export interface ReviewItem {
  author: string;
  country: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface TechFeature {
  icon: string;
  title: string;
}

export const tekniSiteConfig = {
  brandName: 'S7 ERP',
  logoDark: 'assets/img/logo.png',
  logoLight: 'assets/img/logo-light.png',
  supportEmail: 'mailto:contacto@s7erp.com',
  navLinks: [
    { label: 'Inicio', href: '#home' },
    { label: 'Módulos', href: '#demo' },
    { label: 'Capacidades', href: '#features' },
    { label: 'Contacto', href: 'mailto:contacto@s7erp.com' },
  ],
};

export const bannerData = {
  backgroundImage: 'assets/img/banner/banner.jpg',
  headingPrefix: 'Sistema ERP integral para',
  typedWords: ['Ventas y Órdenes', 'Facturación', 'Inventario y POS', 'Analítica en Vivo'],
  description:
    'Centraliza la gestión comercial, financiera y operativa de tu empresa con S7 ERP desde cualquier navegador.',
  badges: [
    { icon: 'assets/img/icon/1.png', alt: 'React', delay: 0 },
    { icon: 'assets/img/icon/2.png', alt: 'Bootstrap', delay: 150 },
    { icon: 'assets/img/icon/3.png', alt: 'CSS3', delay: 300 },
    { icon: 'assets/img/icon/elite.png', alt: 'Enterprise Ready', delay: 450 },
  ],
  previewImages: [
    'assets/img/s7/s7-hero-showcase.jpg',
    'assets/img/s7/02-ventas-ordenes.png',
    'assets/img/s7/03-facturacion-tablero.png',
  ],
};

export const demoSectionData = {
  count: '06',
  title: 'Módulos reales en S7 ERP',
  highlights: ['Gestión Centralizada', 'Tiempo Real', 'Listo para Gerencia'],
  demos: [
    {
      image: 'assets/img/s7/01-modulos-inicio.png',
      title: 'Lanzador de Módulos S7',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
    {
      image: 'assets/img/s7/02-ventas-ordenes.png',
      title: 'Ventas y Órdenes',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
    {
      image: 'assets/img/s7/03-facturacion-tablero.png',
      title: 'Facturación y Finanzas',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
    {
      image: 'assets/img/s7/04-inventario-productos.png',
      title: 'Inventario y Productos',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
    {
      image: 'assets/img/s7/05-contactos.png',
      title: 'Directorio de Contactos',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
    {
      image: 'assets/img/s7/06-tableros-analitica.png',
      title: 'Tableros de Analítica',
      multipageUrl: '#demo',
      onepageUrl: '#features',
    },
  ] as DemoCard[],
};

export const pluginsSectionData = {
  subtitle: '¿Por qué S7 ERP?',
  title: 'Ahorra tiempo con módulos integrados de punta a punta',
  items: [
    { icon: 'assets/img/icon/top/1.png', title: 'Alto Rendimiento' },
    { icon: 'assets/img/icon/top/2.png', title: 'Arquitectura Modular' },
    { icon: 'assets/img/icon/top/3.png', title: 'Diseño Responsivo' },
    { icon: 'assets/img/icon/top/4.png', title: 'Soporte Directo' },
  ] as PluginItem[],
};

export const layoutSectionData = {
  image: 'assets/img/s7/s7-responsive-devices.jpg',
  title: 'Diseño Responsivo\nAcceso desde cualquier dispositivo',
  description:
    'Opera S7 ERP desde escritorio, tablet o móvil con la misma fluidez: consulta ventas, aprueba cotizaciones y revisa tus tableros financieros en todo momento.',
  ctaLabel: 'Explorar Módulos',
  ctaHref: '#demo',
};

export const allPagesSectionData = {
  count: '10+',
  title: 'Pantallas y Vistas Operativas',
  gallery: [
    'assets/img/s7/02-ventas-ordenes.png',
    'assets/img/s7/03-facturacion-tablero.png',
    'assets/img/s7/04-inventario-productos.png',
    'assets/img/s7/05-contactos.png',
    'assets/img/s7/06-tableros-analitica.png',
  ],
};

export const reviewsSectionData = {
  backgroundImage: 'assets/img/shape/1.png',
  headingPrefix: 'Empresas y equipos confían en ',
  headingBrand: 'S7 ERP',
  headingSuffix: ' para su operación diaria.',
  items: [
    {
      author: 'Dirección Comercial',
      country: 'Ventas y Cotizaciones',
      avatar: 'assets/img/envato.png',
      rating: 5,
      comment:
        'El seguimiento desde cotización hasta orden de venta y facturación nos da visibilidad inmediata del pipeline comercial.',
    },
    {
      author: 'Área Financiera',
      country: 'Facturación y Bancos',
      avatar: 'assets/img/envato.png',
      rating: 5,
      comment:
        'Tener facturas, cuentas por cobrar, caja chica y movimientos bancarios en un mismo tablero agilizó nuestros cierres.',
    },
    {
      author: 'Operaciones',
      country: 'Inventario y POS',
      avatar: 'assets/img/envato.png',
      rating: 5,
      comment:
        'Administramos catálogo, servicios y múltiples puntos de venta de manera centralizada sin duplicar información.',
    },
    {
      author: 'Atención al Cliente',
      country: 'Directorio de Contactos',
      avatar: 'assets/img/envato.png',
      rating: 5,
      comment:
        'Toda la información de clientes y empresas está ordenada y disponible al instante para cualquier área.',
    },
    {
      author: 'Gerencia General',
      country: 'Tableros Ejecutivos',
      avatar: 'assets/img/envato.png',
      rating: 5,
      comment:
        'Los tableros de ventas mensuales y mejores cotizaciones permiten tomar decisiones rápidas con datos reales.',
    },
  ] as ReviewItem[],
};

export const featuresSectionData = {
  subtitle: 'Capacidades de S7 ERP',
  title: 'Una suite empresarial completa y lista para crecer',
  items: [
    { icon: 'assets/img/icon/jq.png', title: 'React + TypeScript' },
    { icon: 'assets/img/icon/2.png', title: 'Multiempresa' },
    { icon: 'assets/img/icon/3.png', title: 'Ventas y Cotizaciones' },
    { icon: 'assets/img/icon/4.png', title: 'Facturación' },
    { icon: 'assets/img/icon/5.png', title: 'Cuentas por Cobrar' },
    { icon: 'assets/img/icon/6.png', title: 'Bancos y Caja Chica' },
    { icon: 'assets/img/icon/7.png', title: 'Múltiples POS' },
    { icon: 'assets/img/icon/8.png', title: 'Catálogo de Productos' },
    { icon: 'assets/img/icon/9.png', title: 'Gestión de Contactos' },
    { icon: 'assets/img/icon/10.png', title: 'Tableros de Analítica' },
    { icon: 'assets/img/icon/11.png', title: 'KPIs en Tiempo Real' },
    { icon: 'assets/img/icon/12.png', title: 'Diseño Responsivo' },
    { icon: 'assets/img/icon/13.png', title: 'Alta Velocidad' },
    { icon: 'assets/img/icon/14.png', title: 'Control de Accesos' },
    { icon: 'assets/img/icon/15.png', title: 'Fácil de Adaptar' },
    { icon: 'assets/img/icon/16.png', title: 'Arquitectura Escalable' },
  ] as TechFeature[],
};
