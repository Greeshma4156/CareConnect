client.messages.create({
    body: "This is a test message from your Medical Reminder app!",
    from: TWILIO_PHONE_NUMBER,
    to: "6300163408" 
  })
  .then(message => console.log("Test SMS Sent! Message SID:", message.sid))
  .catch(error => console.error("Error sending SMS:", error));
  