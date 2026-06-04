
import { pePool } from "../../shared/mysql";
import type { AppointmentCountryRepository } from "../../domain/repositories/appointment-country.repository";

export class PeAppointmentRepository implements AppointmentCountryRepository {
  async create(data: {
    appointmentId: string;
    insuredId: string;
    scheduleId: number;
    countryISO: "PE" | "CL";
  }): Promise<void> {
    await pePool.execute(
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