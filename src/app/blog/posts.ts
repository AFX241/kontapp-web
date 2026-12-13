export const posts = [
  {
    slug: "sunat-vencimientos-2026",
    category: "Noticias",
    title: "Cierre de 2026 en Perú: revisa tu próximo vencimiento SUNAT",
    description:
      "Antes de cerrar diciembre, confirma qué periodo debes declarar y qué fecha corresponde a tu RUC.",
    steps: [
      [
        "Identifica el periodo",
        "El mes de presentación puede diferir del periodo declarado. Por ejemplo, si estás preparando en diciembre la declaración mensual de noviembre, busca la fila de noviembre de 2026 en el cronograma de obligaciones mensuales.",
      ],
      [
        "Consulta la fecha oficial",
        "En el portal de SUNAT abre Cronogramas y selecciona obligaciones mensuales. Cruza el periodo con el último dígito del RUC. Verifica si te corresponde una columna especial o una prórroga antes de agendar el pago.",
      ],
      [
        "Separa presentación y pago",
        "Guarda tanto la constancia de presentación como el comprobante de pago. Revisa que el periodo y el tributo coincidan en ambos documentos.",
      ],
    ],
    link: "/servicios/declaraciones",
    action: "Solicitar ayuda con la declaración",
  },
  {
    slug: "sire-sunat",
    category: "SUNAT",
    title: "Cómo revisar el SIRE antes de declarar en Perú",
    description:
      "Concilia tus comprobantes con las propuestas de compras y ventas de SUNAT.",
    steps: [
      [
        "Prepara los documentos",
        "Descarga las propuestas del Registro de Ventas e Ingresos Electrónico y del Registro de Compras Electrónico. Reúne tus comprobantes y notas de crédito del mismo periodo.",
      ],
      [
        "Busca diferencias",
        "Compara RUC, serie, número, fecha, base imponible e impuesto. Si una factura de S/ 590 tiene una nota de crédito de S/ 118, revisa que ambos documentos aparezcan y el saldo sea S/ 472.",
      ],
      [
        "Cierra el periodo",
        "Resuelve las diferencias antes de generar los registros. Conserva las constancias y compara los totales con tu declaración mensual.",
      ],
    ],
    link: "/servicios/sire",
    action: "Ver servicio SIRE",
  },
  {
    slug: "calcular-igv",
    category: "Impuestos",
    title: "Cómo calcular el IGV incluido en una factura",
    description:
      "Aprende a separar la base imponible y el impuesto con un ejemplo en soles.",
    steps: [
      [
        "Precio sin impuesto",
        "Para una operación gravada al 18 %, multiplica la base por 0,18. Sobre S/ 1 000 obtienes S/ 180 de impuesto y un total de S/ 1 180.",
      ],
      [
        "Precio final",
        "Si solo tienes el total, divídelo entre 1,18. Por ejemplo, S/ 590 ÷ 1,18 = S/ 500. La diferencia de S/ 90 es el impuesto. Restar directamente el 18 % del total da un resultado incorrecto.",
      ],
      [
        "Facturas mixtas",
        "Separa primero las operaciones exoneradas o inafectas. Aplica la fórmula únicamente al importe gravado con la tasa del ejemplo.",
      ],
    ],
    link: "/calculadoras/calculadora-igv",
    action: "Calcular IGV",
  },
  {
    slug: "gratificaciones",
    category: "Planillas",
    title: "Gratificación de diciembre en Perú",
    description:
      "Estima la gratificación de Navidad para el régimen laboral general privado.",
    steps: [
      [
        "Cuenta los meses",
        "Revisa los meses calendario completos computables de julio a diciembre. Si ingresaste el 15 de agosto y sigues trabajando en diciembre, normalmente contarás de septiembre a diciembre.",
      ],
      [
        "Calcula la proporción",
        "Con una remuneración computable de S/ 2 400 y cuatro meses completos, la gratificación base es S/ 2 400 × 4 ÷ 6 = S/ 1 600. Revisa por separado la bonificación extraordinaria según tu cobertura de salud y confirma si corresponde un régimen especial.",
      ],
    ],
    link: "/gratificaciones",
    action: "Estimar gratificación",
  },
  {
    slug: "cts",
    category: "Planillas",
    title: "Cómo estimar la CTS paso a paso",
    description:
      "Revisa el periodo y la remuneración computable antes de calcular tu depósito.",
    steps: [
      [
        "Delimita el semestre",
        "En el régimen general privado, el depósito de mayo cubre noviembre a abril y el de noviembre cubre mayo a octubre. Verifica tu régimen y los días computables.",
      ],
      [
        "Obtén la base",
        "Si tu sueldo computable es S/ 1 800 y recibiste una gratificación semestral de S/ 1 800, agrega un sexto de esa gratificación. La base del ejemplo es S/ 2 100.",
      ],
      [
        "Estima el depósito",
        "Por seis meses completos, multiplica S/ 2 100 por 6 y divide entre 12. El resultado es S/ 1 050. Revisa conceptos variables y ausencias antes de comparar con tu liquidación.",
      ],
    ],
    link: "/calculadoras/cts",
    action: "Calcular CTS",
  },
  {
    slug: "errores-declaraciones",
    category: "SUNAT",
    title: "Errores frecuentes al declarar ante SUNAT",
    description:
      "Tres controles para detectar diferencias antes del envío mensual.",
    steps: [
      [
        "Periodo equivocado",
        "Anota el RUC y el mes contable en la hoja de trabajo. Contrástalos con el formulario antes de importar cifras.",
      ],
      [
        "Comprobantes duplicados",
        "Agrupa las operaciones por RUC, tipo, serie y número. Investiga coincidencias antes de sumar los importes. Revisa aparte las anulaciones y notas de crédito.",
      ],
      [
        "Pagos sin conciliar",
        "Compara el importe declarado con los pagos aplicados al mismo periodo. Archiva cada constancia con su número de operación.",
      ],
    ],
    link: "/servicios/declaraciones",
    action: "Revisar mis declaraciones",
  },
  {
    slug: "regimen-tributario",
    category: "Emprendimiento",
    title: "¿Qué régimen tributario conviene a mi negocio en Perú?",
    description:
      "Prepara los datos para comparar el Nuevo RUS, RER, Régimen MYPE Tributario y Régimen General.",
    steps: [
      [
        "Identifica a tus clientes",
        "Si vendes a empresas que exigen factura, descarta el Nuevo RUS. Si atiendes al consumidor final, revisa también si tu forma jurídica y actividad te permiten acogerte.",
      ],
      [
        "Proyecta ventas y gastos",
        "Prepara una estimación anual de ingresos, compras y utilidad. Comprueba los topes y actividades excluidas de cada régimen en SUNAT. Compara la carga de los pagos mensuales y el posible ajuste anual.",
      ],
      [
        "Antes de cambiar",
        "Confirma desde qué periodo puedes hacer el cambio y qué libros debes llevar. Pide una simulación con tus cifras antes de presentar la declaración.",
      ],
    ],
    link: "/servicios/tributaria",
    action: "Consultar mi régimen",
  },
];
