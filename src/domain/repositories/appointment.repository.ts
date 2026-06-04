import { Appointment } from "../entities/appointment";

export interface AppointmentRepository {
  create(appointment: Appointment): Promise<void>;

  updateStatus(id: string, status: "pending" | "completed"): Promise<void>;

  findByInsuredId(insuredId: string): Promise<Appointment[]>;
}