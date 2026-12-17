interface EnlaceBase {
    titulo: string;
    descripcion: string;
    host: string;
    icono: string;
}

export type Enlace =
    | (EnlaceBase & { estado: 'activo'; url: string })
    | (EnlaceBase & { estado: 'construccion'; url?: never });


export const perfil = {
    nombre: 'Juan Carlos Gadea Brenes',
    roles: ['Data Engineer', 'Solutions Architect', 'Full Stack Developer'],
    areas: ['Data Architecture', 'Cloud Platforms', 'Applied AI'],
    ubicacion: 'Rome, Italy',
    disponibilidad: 'Open to international opportunities',
    email: 'jcgambeta89@gmail.com',
    linkedin: 'https://www.linkedin.com/in/jcgadeadev/',
    github: 'https://github.com/JCGadeaDev',
} as const;

export const portafolios = [
    {
        titulo: 'Data & BI Portfolio',
        descripcion:
            'ETL/ELT pipelines, Medallion architecture, Power BI dashboards and analytics with Python.',
        host: 'datascienceportfol.io/jcgambeta89',
        url: 'https://www.datascienceportfol.io/jcgambeta89',
        estado: 'activo',
        icono: 'lucide:chart-no-axes-combined',
    },
    {
        titulo: 'Full\u2011Stack & Cloud Portfolio', // \u2011: guion que no parte de línea
        descripcion:
            '.NET, React, Astro and Next.js applications deployed on Azure, AWS and Google Cloud.',
        host: 'portafolio.jcgadeadev.com',
        url: 'https://portafolio.jcgadeadev.com/',
        estado: 'activo',
        icono: 'lucide:layers',
    },
] satisfies Enlace[];

export const blogs = [
    {
        titulo: 'Tech & Data Blog',
        descripcion:
            'Architecture, data engineering, software development, articles, news and field notes from production projects.',
        host: 'tech.jcgadeadev.com',
        estado: 'construccion',
        icono: 'lucide:terminal',
    },
    {
        titulo: 'Film & Entertainment Blog',
        descripcion: 'Reviews, essays and notes on what I watch, in and out of the theater.',
        host: 'fotograma.jcgadeadev.com',
        estado: 'construccion',
        icono: 'lucide:clapperboard',
    },
] satisfies Enlace[];

export const contacto = [
  { etiqueta: 'LinkedIn', url: perfil.linkedin, host: 'in/jcgadeadev', icono: 'lucide:linkedin' },
  { etiqueta: 'GitHub', url: perfil.github, host: 'JCGadeaDev', icono: 'lucide:github' },
  { etiqueta: 'Email', url: `mailto:${perfil.email}`, host: perfil.email, icono: 'lucide:mail' },
] as const;
