import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";

const eventBridge = new EventBridgeClient({});

export class EventBridgePublisher {
  async publishAppointmentCompleted(appointmentId: string) {
    await eventBridge.send(
      new PutEventsCommand({
        Entries: [
          {
            Source: "appointment",
            DetailType: "appointment-completed",
            Detail: JSON.stringify({ appointmentId }),
            EventBusName: process.env.COMPLETED_EVENT_BUS!,
          },
        ],
      }),
    );
  }
}