import { CompleteAppointmentUseCase } from "../../src/application/use-cases/complete-appointment.usecase";

describe("CompleteAppointmentUseCase", () => {
  const repoMock = {
    updateStatus: jest.fn(),
  };

  const useCase = new CompleteAppointmentUseCase(repoMock as any);

  it("should update appointment to completed", async () => {
    await useCase.execute({
      appointmentId: "abc-123",
    });

    expect(repoMock.updateStatus).toHaveBeenCalledWith("abc-123", "completed");
    expect(repoMock.updateStatus).toHaveBeenCalledTimes(1);
  });
});
