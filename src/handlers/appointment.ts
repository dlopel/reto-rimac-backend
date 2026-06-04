import type {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  SQSEvent,
} from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const sns = new SNSClient({});

const dynamoClient = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(dynamoClient);

export const create = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  try {
    const body = JSON.parse(event.body ?? "{}");

    const { insuredId, scheduleId, countryISO } = body;

    if (!insuredId || !scheduleId || !countryISO) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "insuredId, scheduleId y countryISO son obligatorios",
        }),
      };
    }

    const appointment = {
      id: randomUUID(),
      insuredId,
      scheduleId,
      countryISO,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    await dynamo.send(
      new PutCommand({
        TableName: process.env.APPOINTMENTS_TABLE!,
        Item: appointment,
      }),
    );

    const resultSns = await sns.send(
      new PublishCommand({
        TopicArn: process.env.APPOINTMENTS_TOPIC_ARN,
        Message: JSON.stringify({
          appointmentId: appointment.id,
          insuredId,
          scheduleId,
          countryISO,
        }),
        MessageAttributes: {
          countryISO: {
            DataType: "String",
            StringValue: countryISO,
          },
        },
      }),
    );

    console.log("SNS publish result:", resultSns);

    return {
      statusCode: 202,
      body: JSON.stringify({
        snsMessageId: resultSns.MessageId,
        message: "Appointment is being processed",
        id: appointment.id,
      }),
    };
  } catch (error) {
    console.error(error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Internal server error",
      }),
    };
  }
};

export const complete = async (event: SQSEvent) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);

    const message = body.detail;

    await dynamo.send(
      new UpdateCommand({
        TableName: process.env.APPOINTMENTS_TABLE!,
        Key: {
          id: message.appointmentId,
        },
        UpdateExpression: "SET #status = :status",
        ExpressionAttributeNames: {
          "#status": "status",
        },
        ExpressionAttributeValues: {
          ":status": "completed",
        },
      }),
    );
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

    return {
      statusCode: 200,
      body: JSON.stringify({
        items: result.Items || [],
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Error fetching appointments",
        error,
      }),
    };
  }
};
