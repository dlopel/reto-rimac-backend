import type { APIGatewayProxyEvent, SQSEvent } from "aws-lambda";
import { container } from "../shared/container";
import { createAppointmentSchema } from "../application/validators/create-appointment.schema";

export const create = async (event: APIGatewayProxyEvent) => {
  const body = JSON.parse(event.body ?? "{}");

  const parsed = createAppointmentSchema.safeParse(body);

  if (!parsed.success) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: "Validation error",
        errors: parsed.error.issues,
      }),
    };
  }

  const result = await container.createAppointmentUseCase.execute(parsed.data);

  return {
    statusCode: 202,
    body: JSON.stringify(result),
  };
};

export const complete = async (event: SQSEvent) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);
    const message = body.detail;

    await container.completeAppointmentUseCase.execute({
      appointmentId: message.appointmentId,
    });
  }
};

export const getAll = async (event: APIGatewayProxyEvent) => {
  try {
    const insuredId = event.pathParameters?.insuredId;

    if (!insuredId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "insuredId is required" }),
      };
    }

    const items = await container.getAppointmentsUseCase.execute({
      insuredId,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ items }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error fetching appointments",
      }),
    };
  }
};
