const CDN = "https://cdn.prod.website-files.com/655e20e198e6190260eb2b65/";

export interface Proyecto {
  slug: string;
  nombre: string;
  servicios: string[];
  imagen: string;
  alt: string;
}

/** Proyectos destacados de Inicio, tal como figuran hoy en rowen.es (imágenes alojadas en el CDN de Webflow durante el piloto). */
export const PROYECTOS: Proyecto[] = [
  { slug: "ruters", nombre: "Ruters", servicios: ["Naming", "Identidad", "Desarrollo Web", "Packaging"], imagen: `${CDN}6ada61108b3c366a948cba67_6ada60ec5aef49f964b265e9_ruters-portada-1200.webp`, alt: "Proyecto de branding y web para Ruters" },
  { slug: "waaay", nombre: "Waaay", servicios: ["Naming", "Identidad"], imagen: `${CDN}6ada61108b3c366a948cba64_6ada60ec8c36958702038194_waaay-portada-1200.webp`, alt: "Naming e identidad de marca para Waaay" },
  { slug: "wisehub", nombre: "Wisehub", servicios: ["Naming", "Diseño Web", "Identidad", "Desarrollo Web"], imagen: `${CDN}6ada610f8b3c366a948cba57_6ada60ec544bd41f7e0bdfa3_wisehub-portada-1200.webp`, alt: "Identidad y sitio web de Wisehub" },
  { slug: "encinas-quinzano", nombre: "Encinas Quinzano", servicios: ["Identidad"], imagen: `${CDN}693b1eaeb221b46f39a431d0_01.png`, alt: "Identidad de marca para Encinas Quinzano" },
  { slug: "riberas-de-jose-ignacio", nombre: "Riberas de José Ignacio", servicios: ["Identidad", "Diseño Web"], imagen: `${CDN}666b49d77dc21155f9b74f6e_01-p-1080.jpg`, alt: "Identidad y web de Riberas de José Ignacio" },
  { slug: "arcam", nombre: "Arcam", servicios: ["Identidad"], imagen: `${CDN}6561bf2a2e6693df8402ea3a_Slide%2016_9%20-%2050-p-1080.jpg`, alt: "Identidad de marca para Arcam" },
  { slug: "universo", nombre: "Universo", servicios: ["Identidad", "Diseño Web"], imagen: `${CDN}6560baef5c6377d72ad77b16_63496f2b8ca29583d882224b_Universo-4.jpeg`, alt: "Identidad y diseño web de Universo" },
  { slug: "brokian", nombre: "Brokian", servicios: ["Naming", "Identidad", "Diseño Web"], imagen: `${CDN}6569f71bc6407c0ef40937c2_Slide%2016_9%20-%2085-p-1080.jpg`, alt: "Naming, identidad y web de Brokian" },
];
