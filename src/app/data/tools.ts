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
      href: "/calculadoras/quinta-categoria",
      description: "Calculadora de renta de quinta.",
      icon: Wallet,
    },
    {
      title: "CTS",
      href: "/calculadoras/cts",
      description: "Compensación por Tiempo de Servicios.",
      icon: Briefcase,
    },
    {
      title: "Gratificaciones",
      href: "/calculadoras/gratificaciones",
      description: "Calculadora de gratificaciones.",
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

  ];