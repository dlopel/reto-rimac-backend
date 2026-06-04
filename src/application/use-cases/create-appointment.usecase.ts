import { randomUUID } from "node:crypto";
import { Appointment } from "../../domain/entities/appointment";
import type { AppointmentRepository } from "../../domain/repositories/appointment.repository";

interface CreateAppointmentDTO {
  insuredId: string;
  scheduleId: number;
  countryISO: "PE" | "CL";
}

interface CreateAppointmentResponse {
  id: string;
  message: string;
}

export class CreateAppointmentUseCase {
  constructor(
    private readonly appointmentRepository: AppointmentRepository,
    private readonly snsPublisher: {
      publish: (data: any) => Promise<{ MessageId?: string | undefined }>;
    },
  ) {}

  async execute(
    input: CreateAppointmentDTO,
  ): Promise<CreateAppointmentResponse> {
    const appointment = new Appointment(
      randomUUID(),
      input.insuredId,
      input.scheduleId,
      input.countryISO,
      "pending",
    );

    await this.appointmentRepository.create(appointment);

    await this.snsPublisher.publish({
      appointmentId: appointment.id,
      insuredId: appointment.insuredId,
      scheduleId: appointment.scheduleId,
      countryISO: appointment.countryISO,
    });

    return {
      id: appointment.id,
      message: "Appointment is being processed",
    };
  }
}
