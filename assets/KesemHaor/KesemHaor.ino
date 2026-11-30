const byte LED_PIN = 8;
const bool BLINK_LED = true;
const unsigned long STEP_MS = 500;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);
}

void loop() {
  if (BLINK_LED) {
    delay(STEP_MS);
    digitalWrite(LED_PIN, LOW);
    delay(STEP_MS);
    digitalWrite(LED_PIN, HIGH);
  }
}
