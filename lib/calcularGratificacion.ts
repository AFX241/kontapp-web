export interface GratificacionInput {
  sueldo: number;
  asignacionFamiliar: boolean;
  horasExtras: number;
  comisiones: number;
  meses: number;
  dias: number;
  porcentajeBonificacion: number;
}

export interface GratificacionResultado {
  remuneracionComputable: number;
  gratificacion: number;
  bonificacion: number;
  total: number;
}

const ASIGNACION_FAMILIAR = 113;

export function calcularGratificacion(
  data: GratificacionInput
): GratificacionResultado {

  const asignacion =
    data.asignacionFamiliar
      ? ASIGNACION_FAMILIAR
      : 0;

  const remuneracionComputable =
    data.sueldo +
    asignacion +
    data.horasExtras +
    data.comisiones;

  const tiempo =
    data.meses / 6 +
    data.dias / 180;

  const gratificacion =
    remuneracionComputable * tiempo;

  const bonificacion =
    gratificacion *
    (data.porcentajeBonificacion / 100);

  return {
    remuneracionComputable,
    gratificacion,
    bonificacion,
    total:
      gratificacion +
      bonificacion,
  };
}