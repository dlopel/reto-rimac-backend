import type { SQSEvent } from "aws-lambda";
import { pePool } from "../shared/mysql";
import {
  EventBridgeClient,
  PutEventsCommand,
} from "@aws-sdk/client-eventbridge";

const eventBridge = new EventBridgeClient({});

export const create = async (event: SQSEvent) => {
  for (const record of event.Records) {
    const body = JSON.parse(record.body);

    const message = JSON.parse(body.Message);

    await pePool.execute(
      `
      INSERT INTO appointments (
        id,
        insured_id,
        schedule_id,
        country_iso,
        created_at
      )
      VALUES (?, ?, ?, ?, NOW())
      `,
      [
        message.appointmentId,
        message.insuredId,
        message.scheduleId,
        message.countryISO,
      ],
    );

    await eventBridge.send(
      new PutEventsCommand({
        Entries: [
          {
            Source: "appointment",
            DetailType: "appointment-completed",
            Detail: JSON.stringify({
              appointmentId: message.appointmentId,
            }),
            EventBusName: process.env.COMPLETED_EVENT_BUS!
          },
        ],
      }),
    );
  }
};
