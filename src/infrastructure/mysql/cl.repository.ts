import type { AppointmentCountryRepository } from "../../domain/repositories/appointment-country.repository";
import { clPool } from "../../shared/mysql";

export class ClAppointmentRepository implements AppointmentCountryRepository {
  async create(data: {
    appointmentId: string;
    insuredId: string;
    scheduleId: number;
    countryISO: "PE" | "CL";
  }): Promise<void> {
    await clPool.execute(
      `
      INSERT INTO appointments (
        id,
        insured_id,
        schedule_id,
        country_iso,
        created_at
      )
      VALUES (?, ?, ?, ?, NOW())
      `,
      [data.appointmentId, data.insuredId, data.scheduleId, data.countryISO],
    );
  }
}
