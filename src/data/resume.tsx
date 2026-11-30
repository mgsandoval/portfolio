/**
 * Data for resume text
 */

import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";

export const DATA = {
  name: "Marlon Sandoval",
  initials: "MS",
  url: "https://portfolio-marlon-sandoval.vercel.app",
  location: "La Ceiba, Honduras",
  description:
    "Desarrollador de Software con experiencia desarrollando aplicaciones web. Apasionado por desarrollar aplicaciones web eficientes y escalables.",
  summary:
    "Mi nombre es Marlon Sandoval, soy desarrollador de Software con procedencia hondureña, me implico en el **desarrollo de aplicaciones web para ofrecer soluciones tecnológicas** a personas y emprendimientos. Me dedicaré a **aumentar la eficiencia de tu negocio** y **automatizar procesos que debas hacer todos los días**.",
  avatarUrl: "/me.jpg",
  
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home", navbar: true },
  ],
  contact: {
    social: {
      email: {
        name: "¡Envíame un mensaje!",
        url: "mailto:mgsandoval611@gmail.com?subject=¡Hola%20Marlon!%20Me%20contacto%20contigo%20desde%20tu%20web",
        icon: Icons.email,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/marlon-sandoval",
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mgsandoval",
        icon: Icons.github,
        navbar: true,
      },
    },
  },

  projects: [
    {
      title: "Pafisa",
      href: "/pafisa",
      slug: "pafisa",
      dates: "Noviembre 2025 - Noviembre 2026",
      active: true,
      description:
        "Pafisa administra la calidad de productos, transferencias de stock entre almacenes y consumo de bobinas con la integración de SAP Business One.",
      technologies: [
        "Next.js",
        "Express.js",
        "ASP.NET",
        "Typescript",
        "JavaScript",
        "C#",
        "Tailwind CSS",
        "SQL Server",
        "SAP Business One",
      ],
      links: undefined,
      image: "/pafisa.png",
      video: undefined,
    },
  ],
} as const;
