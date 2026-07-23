import { ClinicSlot } from "../component/interfaces/wecurify";

export const generateSlots = (
  startTime: string,
  endTime: string,
  slotDuration: number,
): ClinicSlot[] => {
  const slots: ClinicSlot[] = [];

  const start = new Date(`1970-01-01T${startTime}:00`);
  const end = new Date(`1970-01-01T${endTime}:00`);

  const current = new Date(start);

  while (current < end) {
    const slotStart = new Date(current);

    current.setMinutes(current.getMinutes() + slotDuration);

    if (current > end) break;

    slots.push({
      id: crypto.randomUUID(),
      startTime: slotStart.toTimeString().slice(0, 5),
      endTime: current.toTimeString().slice(0, 5),
      isBooked: false,
      createdAt: new Date().toISOString(),
      shiftId: "",
    });
  }

  return slots;
};
