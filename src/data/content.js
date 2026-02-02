import {
  Hand,
  Sparkles,
  Paintbrush,
  Heart,
  Instagram,
  MessageCircle,
  Calendar,
} from "lucide-react";

export const content = {
  hero: {
    title: "Arte y Estética en tus Manos",
    subtitle:
      "Realza tu belleza natural con diseños únicos y cuidado profesional.",
    cta: "Reservar Turno",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=2574&auto=format&fit=crop",
  },
  services: [
    {
      id: 1,
      title: "Manicuría Semipermanente",
      description:
        "Esmaltado de larga duración con preparación integral de la uña y cutículas.",
      price: "$15.000",
      icon: Hand,
    },
    {
      id: 2,
      title: "Soft Gel / Kapping",
      description:
        "Estructura ligera para proteger y dar largo a tus uñas naturales.",
      price: "$20.000",
      icon: Sparkles,
    },
    {
      id: 3,
      title: "Nail Art Personalizado",
      description:
        "Diseños a mano alzada, decoraciones 3D, french y efectos especiales.",
      price: "Consultar",
      icon: Paintbrush,
    },
    {
      id: 4,
      title: "Belleza de Pies",
      description:
        "Cuidado completo para tus pies con esmaltado semipermanente o clásico.",
      price: "$18.000",
      icon: Heart,
    },
  ],
  gallery: [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1632922267756-9b712429a54f?q=80&w=800&auto=format&fit=crop",
      alt: "Diseño minimalista",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop",
      alt: "Soft Gel Nude",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=800&auto=format&fit=crop",
      alt: "Nail Art Abstracto",
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=800&auto=format&fit=crop",
      alt: "Francesitas Modernas",
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop",
      alt: "Rojo Clásico",
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1599693359686-22441991ff02?q=80&w=800&auto=format&fit=crop",
      alt: "Glitter y brillos",
    },
  ],
  about: {
    title: "Sobre Mí",
    description:
      "Soy apasionada por el arte en las uñas y la salud de tus manos. Con más de 3 años de experiencia en el rubro, me capacito constantemente en las últimas tendencias y técnicas para ofrecerte un servicio de excelencia. Mi objetivo es que te vayas del estudio sintiéndote renovada.",
    stats: [
      { value: "+500", label: "Clientas Felices" },
      { value: "3", label: "Años de Experiencia" },
      { value: "100%", label: "Dedicación" },
    ],
    image:
      "https://images.unsplash.com/photo-1580618672591-eb18e6756e6e?q=80&w=2564&auto=format&fit=crop",
  },
  contact: {
    instagram: "@tu_instagram",
    whatsapp: "5491112345678",
    email: "hola@tumanicuria.com",
    address: "Palermo, Buenos Aires",
  },
};
