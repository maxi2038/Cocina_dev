/**
 * Devuelve la fecha actual en formato YYYY-MM-DD usando la zona horaria
 * de México (America/Mexico_City), independientemente de donde corra el servidor.
 */
export function getTodayMX(): string {
  return new Date().toLocaleDateString('en-CA', {
    timeZone: 'America/Mexico_City',
  });
}
