"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTodayMX = getTodayMX;
exports.getHoraMX = getHoraMX;
exports.parseDateLocalMX = parseDateLocalMX;
exports.formatDateISOMX = formatDateISOMX;
exports.getMondayOfWeekMX = getMondayOfWeekMX;
exports.getSundayOfWeekMX = getSundayOfWeekMX;
function getTodayMX() {
    return new Date().toLocaleDateString('en-CA', {
        timeZone: 'America/Mexico_City',
    });
}
function getHoraMX() {
    return new Date().toLocaleTimeString('en-GB', {
        timeZone: 'America/Mexico_City',
        hour: '2-digit',
        minute: '2-digit',
    });
}
function parseDateLocalMX(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
}
function formatDateISOMX(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
function getMondayOfWeekMX(dateStr) {
    const target = dateStr || getTodayMX();
    const dt = parseDateLocalMX(target);
    const day = dt.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const monday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + diff, 12, 0, 0);
    return formatDateISOMX(monday);
}
function getSundayOfWeekMX(mondayStr) {
    const dt = parseDateLocalMX(mondayStr);
    const sunday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 6, 12, 0, 0);
    return formatDateISOMX(sunday);
}
//# sourceMappingURL=date.helper.js.map