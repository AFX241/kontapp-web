import type { Topic } from "./contact";

export type Conversion = {
  minute: number;
  action: "clic" | "formulario";
  topic: Topic;
  page: string;
  placement: string;
};

export interface ConversionDB {
  prepare(sql: string): {
    bind(...values: (string | number)[]): { run(): Promise<{ success: boolean }> };
  };
}

export async function persist(db: ConversionDB, event: Conversion) {
  const { minute, action, topic, page, placement } = event;
  const result = await db.prepare(`
    INSERT INTO conversiones (minuto, accion, servicio, pagina, ubicacion)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT (minuto, accion, servicio, pagina, ubicacion)
    DO UPDATE SET total = total + 1
  `).bind(minute, action, topic, page, placement).run();
  if (!result.success) throw new Error("No se pudo registrar la conversión");
}
