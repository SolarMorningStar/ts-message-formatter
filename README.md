# typed-message-templates

A **type-safe message formatter** for templates with `{{placeholders}}`.  
Perfect for notifications, i18n, and system messages.

---

## 🚀 Install
```bash
npm install ts-message-formatter
```

## 📖 Usage
```javascript
import { createFormatter } from "ts-message-formatter";

// Define your templates
const driverMessages = {
  newTrip: "Pickup {{CUSTOMER}} at {{TIME}} from {{LOCATION}}",
  payment: "Payment received for Trip #{{TRIP_ID}}",
  reminder: "Reminder: Trip starts in {{MINUTES}} minutes",
} as const;

// Create formatter
const format = createFormatter(driverMessages);

// ✅ Type-safe usage
console.log(
  format("newTrip", {
    CUSTOMER: "Alice",
    TIME: "10:00 AM",
    LOCATION: "Airport",
  })
);
// → "Pickup Alice at 10:00 AM from Airport"

console.log(
  format("payment", { TRIP_ID: "12345" })
);
// → "Payment received for Trip #12345"

console.log(
  format("reminder", { MINUTES: "15" })
);
// → "Reminder: Trip starts in 15 minutes"
```