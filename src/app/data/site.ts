/** Datos fijos de la empresa (tomados de colher.com.bo). */
export const COMPANY = {
  legalName: 'Colher',
  phone: '+591 3 3243204',
  phoneHref: 'tel:+59133243204',
  email: 'info@colher.com.bo',
  jobsEmail: 'info@colher.com.bo',
  addressLines: ['Barrio 23 de Junio, Av. San Juan', 'Av. Banzer entre 8vo y 9no anillo', 'Santa Cruz de la Sierra, Bolivia'],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Colher+Av+Banzer+Santa+Cruz+Bolivia',
  shopUrl: 'https://colher.github.io/colher-market/',
  social: [
    { name: 'Colher en Facebook', icon: 'facebook', url: 'https://www.facebook.com/colhergroup' },
    { name: 'Colher en Instagram', icon: 'instagram', url: 'https://www.instagram.com/colhergroupbolivia/' },
  ],
  logoWhite: 'brand/Colher-Logo-Blanco-01.png',
  logoColor: 'brand/Colher-Logo-Color-01.png',
};

/** Clientes mencionados en el sitio actual (plataformas donde el consumidor compra los productos). */
export const RETAILERS = ['Farmacorp', 'Farmacias Chávez', 'Hipermaxi', 'IC Norte', 'Fidalga', 'Ketal', 'PedidosYa'];

/** Testimonios reales publicados en colher.com.bo (se muestran en su idioma original). */
export const TESTIMONIALS = [
  {
    name: 'Camila Gontijo',
    role: 'Gerente de Exportaciones',
    company: 'Farmax S.A. · Brasil',
    photo: 'img/camila-gontijo.png',
    quote:
      'En el plan de expansión internacional de cualquier empresa es muy importante tener alianzas que estén de acuerdo con nuestros objetivos de crecimiento. En Bolivia, tener la empresa Colher fue una gran felicidad porque están siempre tan comprometidos con los resultados que la relación se tornó en una alianza ¡y los sentimos parte de nuestra empresa!',
  },
  {
    name: 'Felipe Kopelowicz',
    role: 'CEO',
    company: 'Kopelco S.A. · Argentina',
    photo: 'img/felipe-kopelowicz.png',
    quote:
      'Desde el inicio de nuestra relación comercial con Colher, nos encontramos con un alto grado de profesionalismo en todos sus procesos y en especial en su gente. Siempre predispuestos al trabajo en equipo, Colher se convierte en el partner ideal para construir nuestras marcas en Bolivia.',
  },
];

/** Íconos de cada canal (mismo orden que content.channels.items). */
export const CHANNEL_ICONS = ['store', 'key', 'health', 'market', 'truck'];
/** Íconos de cada paso del proceso (mismo orden que content.home.process). */
export const PROCESS_ICONS = ['ship', 'warehouse', 'shelf', 'spark'];
export const PROCESS_IMAGES = ['img/Importacion-01-web.jpg', 'img/Almacenamiento-01-web.jpg', 'img/Posicionamiento-01-web.jpg', 'img/Activacion-01-web.jpg'];
