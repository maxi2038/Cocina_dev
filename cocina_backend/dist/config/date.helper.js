"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTodayMX = getTodayMX;
exports.getHoraMX = getHoraMX;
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
//# sourceMappingURL=date.helper.js.map