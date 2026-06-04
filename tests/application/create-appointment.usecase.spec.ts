import { CreateAppointmentUseCase } from "../../src/application/use-cases/create-appointment.usecase";
import { createAppointmentSchema } from "../../src/application/validators/create-appointment.schema";

describe("CreateAppointmentUseCase", () => {
  const repoMock = {
    create: jest.fn(),
    updateStatus: jest.fn(),
    findByInsuredId: jest.fn(),
  };

  const snsMock = {
    publish: jest.fn(),
  };

  const useCase = new CreateAppointmentUseCase(repoMock as any, snsMock as any);

  it("should fail if input is invalid", async () => {
    const result = createAppointmentSchema.safeParse({
      insuredId: "1",
      scheduleId: -1,
      countryISO: "PE",
    });

    expect(result.success).toBe(false);
  });

  it("should create appointment and publish event", async () => {
    snsMock.publish.mockResolvedValue({ MessageId: "123" });

    const result = await useCase.execute({
      insuredId: "12345",
      scheduleId: 1,
      countryISO: "PE",
    });

    expect(repoMock.create).toHaveBeenCalled();
    expect(snsMock.publish).toHaveBeenCalled();
    expect(result).toHaveProperty("id");
    expect(result.message).toBe("Appointment is being processed");
  });
});
