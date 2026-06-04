import type { SQSEvent } from "aws-lambda";
import { container } from "../shared/container";

export const create = async (event: SQSEvent) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);
    const message = JSON.parse(body.Message);

    await container.processPeAppointmentUseCase.execute({
      appointmentId: message.appointmentId,
      insuredId: message.insuredId,
      scheduleId: message.scheduleId,
      countryISO: message.countryISO,
    });
  }
};
