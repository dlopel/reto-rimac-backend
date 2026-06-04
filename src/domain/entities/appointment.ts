export type AppointmentStatus = "pending" | "completed";

export class Appointment {
  constructor(
    public readonly id: string,
    public readonly insuredId: string,
    public readonly scheduleId: number,
    public readonly countryISO: "PE" | "CL",
    public status: AppointmentStatus = "pending",
    public readonly createdAt: string = new Date().toISOString(),
  ) {}

  markCompleted() {
    this.status = "completed";
  }
}