import { SITE_CONFIG } from "@/data/site";
import { getDoctorBySlug } from "@/data/doctors";

export interface TimeSlot {
  time: string;
  label: string;
  available: boolean;
}

/**
 * Generates simulated appointment slots for a given date, doctor, and consultation duration.
 * Prevents appointments from extending beyond operating hours (09:00 - 17:00) or overlapping
 * the 13:00 - 14:00 midday break.
 */
export function generateSimulatedSlots(
  dateStr: string,
  durationMinutes: number,
  doctorSlug: string | null
): TimeSlot[] {
  if (!dateStr) return [];

  const date = new Date(`${dateStr}T12:00:00`);
  const dayOfWeek = date.getDay();

  // Clinic closed on Sundays
  if (dayOfWeek === 0) return [];

  // Check if specific doctor works on this day
  if (doctorSlug && doctorSlug !== "any") {
    const doc = getDoctorBySlug(doctorSlug);
    if (doc && !doc.availableDays.includes(dayOfWeek)) {
      return [];
    }
  }

  const { startHour, endHour, lunchStartHour, lunchEndHour } =
    SITE_CONFIG.operatingHours;

  const slots: TimeSlot[] = [];
  const startMinutes = startHour * 60;
  const endMinutes = endHour * 60;
  const lunchStart = lunchStartHour * 60;
  const lunchEnd = lunchEndHour * 60;

  // Deterministic pseudo-availability seed from date + doctor
  const seedBase =
    dateStr.split("-").reduce((acc, n) => acc + parseInt(n, 10), 0) +
    (doctorSlug ? doctorSlug.length : 3);

  for (let m = startMinutes; m + durationMinutes <= endMinutes; m += 30) {
    // Skip slots that overlap the midday break
    if (m < lunchEnd && m + durationMinutes > lunchStart) {
      continue;
    }

    const hours = Math.floor(m / 60);
    const mins = m % 60;
    const time = `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;

    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    const label = `${displayHour}:${mins.toString().padStart(2, "0")} ${period}`;

    // Deterministic simulated busy slots (~25% unavailable)
    const hash = (seedBase + m / 30) % 7;
    const available = hash !== 1 && hash !== 4;

    slots.push({ time, label, available });
  }

  return slots;
}

export function isDateUnavailable(date: Date, doctorSlug: string | null): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date < today) return true;

  const day = date.getDay();
  if (day === 0) return true; // Closed Sundays

  if (doctorSlug && doctorSlug !== "any") {
    const doc = getDoctorBySlug(doctorSlug);
    if (doc && !doc.availableDays.includes(day)) {
      return true;
    }
  }

  return false;
}
