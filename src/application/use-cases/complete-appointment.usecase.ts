import type { AppointmentRepository } from "../../domain/repositories/appointment.repository";

interface CompleteAppointmentDTO {
  appointmentId: string;
}

export class CompleteAppointmentUseCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepository,
  ) {}

  async execute(input: CompleteAppointmentDTO): Promise<void> {
    await this.appointmentRepository.updateStatus(
      input.appointmentId,
      "completed",
    );
  }
}