import type { AppointmentCountryRepository } from "../../domain/repositories/appointment-country.repository";
import { EventBridgePublisher } from "../../infrastructure/eventbridge/eventbridge.publisher";

interface ProcessCountryAppointmentDTO {
  appointmentId: string;
  insuredId: string;
  scheduleId: number;
  countryISO: "PE" | "CL";
}

export class ProcessCountryAppointmentUseCase {
  constructor(
    private readonly countryRepository: AppointmentCountryRepository,
    private readonly eventPublisher: EventBridgePublisher,
  ) {}

  async execute(input: ProcessCountryAppointmentDTO): Promise<void> {
    await this.countryRepository.create(input);
    await this.eventPublisher.publishAppointmentCompleted(input.appointmentId);
  }
}
