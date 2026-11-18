# Voice-First UPI Guide for Elders (Mini Project)

A runnable full-stack **UPI guidance simulator** built with:
- Frontend: React + Vite + browser Speech Recognition / Speech Synthesis
- Backend: Java 17 + Spring Boot + Spring Data JPA
- Database: MySQL

> Safety scope: this is a demonstration and guidance prototype. It does **not** connect to UPI/banks and does **not** transfer money. Never enter or store a UPI PIN, OTP, password, or banking credential.

## 1. Prerequisites
- Java 17+
- Maven 3.9+
- Node.js 18+
- MySQL 8+

## 2. Create the MySQL database
Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE voice_upi_guide;
```

The backend uses `root` / `password` by default. Update `backend/src/main/resources/application.properties` if your MySQL username/password differ.

## 3. Start the backend
Open a terminal in `backend`:

```bash
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`
Health check: `http://localhost:8080/api/health`

Spring Boot creates the `transactions` table automatically.

## 4. Start the frontend
Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

## 5. Try the application
1. Choose English or Kannada.
2. Type a recipient and amount, or use the microphone and say something like:
   - English: "Pay 250 to Ramesh"
   - Kannada speech recognition depends on browser/device language support.
3. Review the recipient and amount carefully.
4. Press **Confirm demo transaction** to save a simulated transaction to MySQL.
5. View the recent demo history.

## Browser notes
- Voice recognition works best in a supported browser such as Chrome or Edge and may require microphone permission and an internet connection.
- Speech synthesis is provided by the browser/device. Kannada voices vary by operating system.
- If speech recognition is unavailable, the text form remains fully usable.

## Project structure
```text
voice-first-upi-guide/
  backend/   Spring Boot REST API + MySQL
  frontend/  React voice-first UI
```

## API
- `GET /api/health` — backend status
- `GET /api/transactions` — list recent simulated transactions
- `POST /api/transactions/demo` — save a simulated transaction
  ```json
  {"recipient":"Ramesh","amount":250,"language":"en-IN"}
  ```

## Important limitations
This mini project demonstrates accessible guidance, input validation, spoken prompts, confirmation, and a local prototype history. A real UPI integration requires approved provider/bank APIs, security reviews, and compliance. Do not attempt to collect UPI PINs or OTPs in this app.
