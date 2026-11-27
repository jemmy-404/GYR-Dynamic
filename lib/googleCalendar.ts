/**
 * Helper utility for Google Calendar synchronization and 1-click meeting creation.
 */

export interface CalendarEventDetails {
  title: string;
  description: string;
  startTime: string; // ISO or YYYY-MM-DDTHH:mm:ss
  endTime: string;   // ISO or YYYY-MM-DDTHH:mm:ss
  location?: string;
  guestEmail?: string;
  guestName?: string;
}

/**
 * Generates an instant Google Calendar template URL that opens Google Calendar
 * with the event pre-filled (Title, Date, Time, Meet details, and Description).
 */
export function generateGoogleCalendarUrl(event: {
  title: string;
  description: string;
  date: string;     // YYYY-MM-DD
  time: string;     // HH:mm
  durationMinutes?: number;
  location?: string;
}): string {
  const duration = event.durationMinutes || 30;
  
  // Format dates into YYYYMMDDTHHmmssZ
  const [year, month, day] = event.date.split("-").map(Number);
  const [hour, min] = event.time.split(":").map(Number);
  
  const start = new Date(Date.UTC(year, month - 1, day, hour, min));
  const end = new Date(start.getTime() + duration * 60 * 1000);

  const formatGDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    details: event.description,
    location: event.location || "Google Meet / Video Call",
    dates: `${formatGDate(start)}/${formatGDate(end)}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Generates standard .ics content for Apple Calendar, Google Calendar, and Outlook.
 */
export function generateIcsContent(event: {
  title: string;
  description: string;
  date: string;
  time: string;
  durationMinutes?: number;
  location?: string;
}): string {
  const duration = event.durationMinutes || 30;
  const [year, month, day] = event.date.split("-").map(Number);
  const [hour, min] = event.time.split(":").map(Number);
  
  const start = new Date(Date.UTC(year, month - 1, day, hour, min));
  const end = new Date(start.getTime() + duration * 60 * 1000);
  
  const formatIcsDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GYR Studio//Booking System//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:booking-${Date.now()}@gyrstudio.com`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, "\\n")}`,
    `LOCATION:${event.location || "Google Meet / Video Call"}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
