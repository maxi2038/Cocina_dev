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
