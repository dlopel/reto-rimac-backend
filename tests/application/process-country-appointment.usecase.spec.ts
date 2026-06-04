import { ProcessCountryAppointmentUseCase } from "../../src/application/use-cases/process-country-appointment.usecase";

describe("ProcessCountryAppointmentUseCase", () => {
  const repoMock = {
    create: jest.fn(),
  };

  const eventMock = {
    publishAppointmentCompleted: jest.fn(),
  };

  const useCase = new ProcessCountryAppointmentUseCase(
    repoMock as any,
    eventMock as any,
  );

  it("should store in mysql and publish event", async () => {
    await useCase.execute({
      appointmentId: "abc-123",
      insuredId: "12345",
      scheduleId: 1,
      countryISO: "PE",
    });

    expect(repoMock.create).toHaveBeenCalled();
    expect(eventMock.publishAppointmentCompleted).toHaveBeenCalledWith(
      "abc-123",
    );
    expect(repoMock.create).toHaveBeenCalledTimes(1);
    expect(eventMock.publishAppointmentCompleted).toHaveBeenCalledTimes(1);
  });
});
