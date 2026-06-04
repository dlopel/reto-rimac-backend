import { z } from "zod";

export const createAppointmentSchema = z.object({
  insuredId: z
    .string()
    .length(5, "insuredId must have 5 characters"),

  scheduleId: z.number().int().positive(),

  countryISO: z.enum(["PE", "CL"]),
});