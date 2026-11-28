import { reportDateRange } from "../Services/reportDates";

it("includes the entire final calendar day, even in a one-day report", () => {
    expect(reportDateRange("2024-02-29", "2024-02-29")).toEqual({
        start: new Date("2024-02-29T00:00:00.000Z"),
        end: new Date("2024-02-29T23:59:59.999Z"),
    });
});

it("rejects impossible or reversed dates", () => {
    expect(reportDateRange("2025-02-29", "2025-03-01")).toBeNull();
    expect(reportDateRange("2025-03-02", "2025-03-01")).toBeNull();
});

it("preserves explicit timestamp boundaries for API callers", () => {
    expect(reportDateRange("2025-03-01T01:00:00+05:30", "2025-03-01T12:00:00Z")).toEqual({
        start: new Date("2025-02-28T19:30:00Z"),
        end: new Date("2025-03-01T12:00:00Z"),
    });
});
