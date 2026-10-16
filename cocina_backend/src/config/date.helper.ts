/**
 * Devuelve la fecha actual en formato YYYY-MM-DD usando la zona horaria
 * de México (America/Mexico_City), independientemente de donde corra el servidor.
 */
export function getTodayMX(): string {
  return new Date().toLocaleDateString('en-CA', {
    timeZone: 'America/Mexico_City',
  });
}

/**
 * Devuelve la hora actual en México como "HH:MM".
 */
export function getHoraMX(): string {
  return new Date().toLocaleTimeString('en-GB', {
    timeZone: 'America/Mexico_City',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function parseDateLocalMX(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

export function formatDateISOMX(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getMondayOfWeekMX(dateStr?: string): string {
  const target = dateStr || getTodayMX();
  const dt = parseDateLocalMX(target);
  const day = dt.getDay(); // 0 = Domingo, 1 = Lunes
  const diff = day === 0 ? -6 : 1 - day;
  const monday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + diff, 12, 0, 0);
  return formatDateISOMX(monday);
}

export function getSundayOfWeekMX(mondayStr: string): string {
  const dt = parseDateLocalMX(mondayStr);
  const sunday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 6, 12, 0, 0);
  return formatDateISOMX(sunday);
}
