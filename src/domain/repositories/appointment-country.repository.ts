export interface AppointmentCountryRepository {
  create(data: {
    appointmentId: string;
    insuredId: string;
    scheduleId: number;
    countryISO: "PE" | "CL";
  }): Promise<void>;
}