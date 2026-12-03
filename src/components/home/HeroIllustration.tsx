export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 520 460"
      fill="none"
      role="presentation"
      aria-hidden="true"
      className="h-auto w-full"
    >
      {/* Fondo */}
      <rect x="46" y="26" width="430" height="404" rx="36" fill="#EFF6FF" />

      {/* Puntos decorativos */}
      <g fill="#BFDBFE">
        <circle cx="86" cy="70" r="3.5" />
        <circle cx="110" cy="70" r="3.5" />
        <circle cx="134" cy="70" r="3.5" />
        <circle cx="86" cy="94" r="3.5" />
        <circle cx="110" cy="94" r="3.5" />
        <circle cx="134" cy="94" r="3.5" />
      </g>

      {/* Tarjeta principal */}
      <rect
        x="78"
        y="68"
        width="300"
        height="316"
        rx="24"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="2"
      />

      {/* Encabezado de la tarjeta */}
      <circle cx="116" cy="112" r="18" fill="#DBEAFE" />
      <rect x="146" y="100" width="104" height="10" rx="5" fill="#CBD5E1" />
      <rect x="146" y="118" width="68" height="10" rx="5" fill="#E2E8F0" />

      <rect x="292" y="98" width="64" height="28" rx="14" fill="#ECFDF5" />
      <circle cx="307" cy="112" r="4" fill="#10B981" />
      <rect x="317" y="108" width="30" height="8" rx="4" fill="#6EE7B7" />

      {/* Filas con checks */}
      <g>
        <circle cx="112" cy="168" r="11" fill="#ECFDF5" />
        <path
          d="M107 168l4 4 7-8"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="136" y="158" width="180" height="10" rx="5" fill="#E2E8F0" />
        <rect x="136" y="174" width="120" height="8" rx="4" fill="#F1F5F9" />
      </g>

      <g>
        <circle cx="112" cy="210" r="11" fill="#ECFDF5" />
        <path
          d="M107 210l4 4 7-8"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="136" y="200" width="196" height="10" rx="5" fill="#E2E8F0" />
        <rect x="136" y="216" width="96" height="8" rx="4" fill="#F1F5F9" />
      </g>

      <g>
        <circle cx="112" cy="252" r="11" fill="#ECFDF5" />
        <path
          d="M107 252l4 4 7-8"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="136" y="242" width="160" height="10" rx="5" fill="#E2E8F0" />
        <rect x="136" y="258" width="132" height="8" rx="4" fill="#F1F5F9" />
      </g>

      {/* Mini gráfico */}
      <rect x="104" y="352" width="252" height="2" fill="#E2E8F0" />
      <rect x="112" y="312" width="24" height="40" rx="6" fill="#3B82F6" />
      <rect x="148" y="292" width="24" height="60" rx="6" fill="#10B981" />
      <rect x="184" y="302" width="24" height="50" rx="6" fill="#F59E0B" />
      <rect x="220" y="282" width="24" height="70" rx="6" fill="#8B5CF6" />

      {/* Badge check flotante */}
      <circle cx="396" cy="104" r="38" fill="#10B981" />
      <path
        d="M378 104l12 12 22-24"
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tarjeta flotante de cálculos */}
      <rect
        x="334"
        y="292"
        width="122"
        height="106"
        rx="18"
        fill="#FFFFFF"
        stroke="#E2E8F0"
        strokeWidth="2"
      />
      <rect x="352" y="310" width="86" height="10" rx="5" fill="#DBEAFE" />
      <g fill="#EFF6FF">
        <rect x="352" y="332" width="22" height="22" rx="6" />
        <rect x="384" y="332" width="22" height="22" rx="6" />
        <rect x="416" y="332" width="22" height="22" rx="6" />
        <rect x="352" y="362" width="22" height="22" rx="6" />
        <rect x="384" y="362" width="22" height="22" rx="6" />
      </g>
      <rect x="416" y="362" width="22" height="22" rx="6" fill="#10B981" />

      {/* Detalles decorativos */}
      <circle cx="70" cy="352" r="20" stroke="#F59E0B" strokeWidth="8" />
      <circle cx="452" cy="286" r="11" fill="#BFDBFE" />
      <circle cx="64" cy="176" r="7" fill="#A7F3D0" />
    </svg>
  );
}
