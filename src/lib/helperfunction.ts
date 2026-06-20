import { addMinutes } from "date-fns";
export const calculateAge = (birthdate: string): number => {
  if (!birthdate) return 0;

  const today = new Date();
  const birthDate = new Date(birthdate);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const generateSlots = (
  startTime: string,
  endTime: string,
  duration: number,
) => {
  const slots: {
    startTime: Date;
    endTime: Date;
  }[] = [];

  let current = new Date(`2000-01-01T${startTime}:00`);

  const end = new Date(`2000-01-01T${endTime}:00`);

  while (current < end) {
    const slotEnd = addMinutes(current, duration);

    if (slotEnd > end) break;

    slots.push({
      startTime: new Date(current),
      endTime: new Date(slotEnd),
    });

    current = slotEnd;
  }

  return slots;
};

import { format } from "date-fns";

export const generateSlotPreview = (
  startTime: string,
  endTime: string,
  duration: number,
) => {
  const slots: string[] = [];

  let current = new Date(`2000-01-01T${startTime}:00`);

  const end = new Date(`2000-01-01T${endTime}:00`);

  while (current < end) {
    const slotEnd = addMinutes(current, duration);

    if (slotEnd > end) break;

    slots.push(`${format(current, "HH:mm")} - ${format(slotEnd, "HH:mm")}`);

    current = slotEnd;
  }

  return slots;
};

export const formatTimeForInput = (dateString: string) => {
  const date = new Date(dateString);

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};
