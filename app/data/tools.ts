import {
  Calculator,
  Wallet,
  Landmark,
  Receipt,
  Gift,
  Briefcase,
  DollarSign,
} from "lucide-react";

export const toolCategories = [
  {
  title: "Laboral",
  tools: [
    {
      title: "Quinta Categoría",
      href: "/quinta-categoria",
      description: "Calculadora de renta de quinta.",
      icon: Wallet,
    },
    {
      title: "CTS",
      href: "/cts",
      description: "Compensación por Tiempo de Servicios.",
      icon: Briefcase,
    },
    {
      title: "Gratificaciones",
      href: "/gratificaciones",
      description: "Calculadora laboral.",
      icon: Gift,
    },
  ],
},

  {
    title: "🏛 SUNAT",
    tools: [
      {
        title: "Validar RUC",
        description: "Consulta empresas.",
        href: "#",
        icon: Landmark,
        disabled: true,
      },
      {
        title: "Tipo de Cambio",
        description: "Consulta SUNAT.",
        href: "#",
        icon: DollarSign,
        disabled: true,
      },
    ],
  },

  {
    title: "💼 Laboral",
    tools: [
      {
        title: "CTS",
        description: "Calculadora CTS.",
        href: "#",
        icon: Receipt,
        disabled: true,
      },
      {
        title: "Gratificación",
        description: "Calculadora Gratificación.",
        href: "#",
        icon: Gift,
        disabled: true,
      },
      {
        title: "Liquidación",
        description: "Beneficios laborales.",
        href: "#",
        icon: Briefcase,
        disabled: true,
      },
    ],
  },
];