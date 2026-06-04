import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const sns = new SNSClient({});

export class SnsPublisher {
  async publish(data: any) {
    const result = await sns.send(
      new PublishCommand({
        TopicArn: process.env.APPOINTMENTS_TOPIC_ARN!,
        Message: JSON.stringify(data),
        MessageAttributes: {
          countryISO: {
            DataType: "String",
            StringValue: data.countryISO,
          },
        },
      }),
    );

    return {
      MessageId: result.MessageId,
    };
  }
}