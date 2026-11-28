const calendarDate = /^\d{4}-\d{2}-\d{2}$/;
const timestamp = /^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/;

function parseBoundary(value: unknown, endOfDay: boolean): Date | null {
    if (typeof value !== "string" || (!calendarDate.test(value) && !timestamp.test(value))) return null;
    const day = value.slice(0, 10);
    const midnight = new Date(`${day}T00:00:00.000Z`);
    if (!Number.isFinite(midnight.getTime()) || midnight.toISOString().slice(0, 10) !== day) return null;
    if (timestamp.test(value)) {
        const instant = new Date(value);
        return Number.isFinite(instant.getTime()) ? instant : null;
    }
    if (endOfDay) midnight.setUTCHours(23, 59, 59, 999);
    return midnight;
}

export function reportDateRange(startInput: unknown, endInput: unknown) {
    const start = parseBoundary(startInput, false);
    const end = parseBoundary(endInput, true);
    return start && end && start <= end ? { start, end } : null;
}
