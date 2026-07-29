export interface CTSInput {
  sueldo: number;
  asignacionFamiliar: boolean;
  horasExtras: number;
  comisiones: number;
  gratificacion: number;
  meses: number;
  dias: number;
}

export interface CTSResultado {
  remuneracionComputable: number;
  cts: number;
}

const ASIGNACION_FAMILIAR = 113;

export function calcularCTS(
  data: CTSInput
): CTSResultado {

  const asignacion =
    data.asignacionFamiliar
      ? ASIGNACION_FAMILIAR
      : 0;

  const remuneracionComputable =
    data.sueldo +
    asignacion +
    data.horasExtras +
    data.comisiones +
    data.gratificacion / 6;

  const tiempo =
    data.meses / 12 +
    data.dias / 360;

  const cts =
    remuneracionComputable * tiempo;

  return {
    remuneracionComputable,
    cts,
  };
}