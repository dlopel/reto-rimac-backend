import { DynamoAppointmentRepository } from "../infrastructure/dynamodb/appointment.dynamo.repository";
import { SnsPublisher } from "../infrastructure/sns/sns.publisher";
import { CreateAppointmentUseCase } from "../application/use-cases/create-appointment.usecase";
import { CompleteAppointmentUseCase } from "../application/use-cases/complete-appointment.usecase";
import { GetAppointmentsUseCase } from "../application/use-cases/get-appointments.usecase";
import { ProcessCountryAppointmentUseCase } from "../application/use-cases/process-country-appointment.usecase";
import { PeAppointmentRepository } from "../infrastructure/mysql/pe.repository";
import { ClAppointmentRepository } from "../infrastructure/mysql/cl.repository";
import { EventBridgePublisher } from "../infrastructure/eventbridge/eventbridge.publisher";

const appointmentRepository = new DynamoAppointmentRepository();
const snsPublisher = new SnsPublisher();
const peRepository = new PeAppointmentRepository();
const clRepository = new ClAppointmentRepository();
const eventPublisher = new EventBridgePublisher();

export const container = {
  createAppointmentUseCase: new CreateAppointmentUseCase(
    appointmentRepository,
    snsPublisher,
  ),

  completeAppointmentUseCase: new CompleteAppointmentUseCase(
    appointmentRepository,
  ),

  getAppointmentsUseCase: new GetAppointmentsUseCase(appointmentRepository),

  processPeAppointmentUseCase: new ProcessCountryAppointmentUseCase(
    peRepository,
    eventPublisher,
  ),

  processClAppointmentUseCase: new ProcessCountryAppointmentUseCase(
    clRepository,
    eventPublisher,
  ),
};
