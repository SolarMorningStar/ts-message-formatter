import { createFormatter } from "../src";

const messages = {
  newTrip: "Pickup {{CUSTOMER}} at {{TIME}} from {{LOCATION}}",
  payment: "Payment received for Trip #{{TRIP_ID}}"
} as const;

describe("Message Formatter", () => {
  const format = createFormatter(messages);

  it("formats a message with all placeholders", () => {
    const result = format("newTrip", {
      CUSTOMER: "Alice",
      TIME: "10:00 AM",
      LOCATION: "Airport",
    });
    expect(result).toBe("Pickup Alice at 10:00 AM from Airport");
  });

  it("shows <PLACEHOLDER> if missing param", () => {
    // @ts-expect-error should fail type check at compile time
    const result = format("payment", {});
    expect(result).toBe("Payment received for Trip #<TRIP_ID>");
  });
});
