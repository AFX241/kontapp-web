export interface TiempoCTS {
  meses: number;
  dias: number;
}

export function calcularTiempoCTS(
  fechaIngreso: Date,
  fechaFin: Date
): TiempoCTS {

  if (fechaIngreso >= fechaFin) {
    return {
      meses: 0,
      dias: 0,
    };
  }

  let meses =
    (fechaFin.getFullYear() - fechaIngreso.getFullYear()) * 12 +
    (fechaFin.getMonth() - fechaIngreso.getMonth());

  let dias =
    fechaFin.getDate() - fechaIngreso.getDate();

  if (dias < 0) {
    meses--;
    dias += 30;
  }

  return {
    meses,
    dias,
  };
}