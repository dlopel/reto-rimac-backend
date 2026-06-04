import type { AppointmentRepository } from "../../domain/repositories/appointment.repository";
import { Appointment } from "../../domain/entities/appointment";

interface GetAppointmentsDTO {
  insuredId: string;
}

export class GetAppointmentsUseCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepository,
  ) {}

  async execute(input: GetAppointmentsDTO): Promise<Appointment[]> {
    return this.appointmentRepository.findByInsuredId(input.insuredId);
  }
}