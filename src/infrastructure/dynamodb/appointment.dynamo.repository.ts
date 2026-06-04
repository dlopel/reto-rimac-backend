import {
  DynamoDBDocumentClient,
  PutCommand,
  UpdateCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

import { Appointment } from "../../domain/entities/appointment";
import type { AppointmentRepository } from "../../domain/repositories/appointment.repository";

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);

export class DynamoAppointmentRepository implements AppointmentRepository {
  async create(appointment: Appointment): Promise<void> {
    await dynamo.send(
      new PutCommand({
        TableName: process.env.APPOINTMENTS_TABLE!,
        Item: {
          id: appointment.id,
          insuredId: appointment.insuredId,
          scheduleId: appointment.scheduleId,
          countryISO: appointment.countryISO,
          status: appointment.status,
          createdAt: appointment.createdAt,
        },
      }),
    );
  }

  async updateStatus(id: string, status: "pending" | "completed"): Promise<void> {
    await dynamo.send(
      new UpdateCommand({
        TableName: process.env.APPOINTMENTS_TABLE!,
        Key: { id },
        UpdateExpression: "SET #status = :status",
        ExpressionAttributeNames: {
          "#status": "status",
        },
        ExpressionAttributeValues: {
          ":status": status,
        },
      }),
    );
  }

  async findByInsuredId(insuredId: string): Promise<Appointment[]> {
    const result = await dynamo.send(
      new QueryCommand({
        TableName: process.env.APPOINTMENTS_TABLE!,
        IndexName: "insuredId-index",
        KeyConditionExpression: "insuredId = :insuredId",
        ExpressionAttributeValues: {
          ":insuredId": insuredId,
        },
      }),
    );

    return (result.Items || []) as Appointment[];
  }
}