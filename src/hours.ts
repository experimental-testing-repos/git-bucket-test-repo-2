export interface ServiceWindow {
  day: string;
  open: string;
  close: string;
}

export const BISTRO_HOURS: ServiceWindow[] = [
  { day: "Mon-Thu", open: "11:30", close: "21:30" },
  { day: "Fri-Sat", open: "11:30", close: "23:00" },
  { day: "Sun", open: "10:00", close: "20:00" },
];
