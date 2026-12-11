# Hybrid Bus and Taxi Booking System

A full-stack transport booking application that combines bus and taxi services into one platform. Users can explore bus-only, taxi-only, and hybrid travel options, select bus seats, arrange last-mile taxi travel, and view combined booking costs.

## Project Overview

The **Hybrid Bus and Taxi Booking System** aims to simplify urban and intercity transportation by connecting bus journeys with last-mile taxi services.

For example, a user travelling from Chennai to Coimbatore can select a bus journey and optionally arrange a taxi from the bus drop-off point to their final destination.

## Key Features

- **Transport Options:** Bus-only, taxi-only, and hybrid travel options.
- **Route Search:** Enter source and destination locations.
- **Bus Seat Selection:** View seat availability and select seats.
- **Booking Management:** Create bookings and track booking status.
- **Last-Mile Taxi Booking:** Arrange taxi travel after the bus journey.
- **Combined Fare Calculation:** Calculate the total bus and taxi fare.
- **Payment Interface:** Payment selection and simulated payment processing.
- **Tamil Nadu Routes:** Sample routes covering major cities in Tamil Nadu.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React Native, Expo, JavaScript |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB, Mongoose |
| Navigation | React Navigation |
| Development Tools | Git, GitHub, VS Code |

## Application Workflow

1. User logs in to the application.
2. Enters the source and destination.
3. Views available bus, taxi, and hybrid travel options.
4. Selects a bus and chooses available seats.
5. Optionally arranges a taxi for the remaining journey.
6. Reviews the combined fare.
7. Completes the simulated payment process.
8. Receives booking confirmation.

## System Architecture

```text
        User
         |
         v
 React Native + Expo
         |
         v
     API Services
         |
         v
 Node.js + Express.js
         |
         v
     MongoDB
         |
         v
 Booking and Route Data
```

## Project Structure

```text
hybridbusandtaxibooking/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── scripts/
│   ├── package.json
│   └── tsconfig.json
│
├── src/
│   ├── screens/
│   ├── services/
│   └── styles/
│
├── docs/
├── App.js
├── app.json
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Expo Go or Android Studio emulator

### 1. Clone the Repository

```bash
git clone https://github.com/Harisekaran-G/hybridbusandtaxibooking.git

cd hybridbusandtaxibooking
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Never commit your `.env` file or database credentials.

### 3. Start the Backend

```bash
npm run dev
```

The backend is configured to run on:

```text
http://localhost:3000
```

### 4. Initialize Database Data

In a separate terminal:

```bash
cd backend
npm run seed
```

### 5. Start the Frontend

Open another terminal in the project root:

```bash
npm install
npm start
```

For web:

```bash
npm run web
```

For Android:

```bash
npm run android
```

For physical Android devices, configure the API base URL to use your computer's local network IP address instead of `localhost`.

## Main API Endpoints

The documented API includes:

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/bookBus` | Book bus seats |
| POST | `/api/bookTaxiAfterBus` | Arrange taxi after bus travel |
| POST | `/api/bookTaxiOnly` | Taxi-only booking |
| POST | `/api/processPayment` | Process simulated payment |
| GET | `/api/getBookings/:userId` | Retrieve user bookings |
| POST | `/api/getBusOptions` | Retrieve bus options |
| POST | `/api/getBusDetails` | Retrieve bus and seat details |

## Database Models

The project includes data models for:

- **User:** User account information.
- **Bus:** Route, fare, schedule and seat availability.
- **Booking:** Booking type, selected seats, taxi details, total fare and payment status.
- **Taxi:** Taxi-related information.

## Important Implementation Notes

- Payment processing is simulated; no real payment gateway is connected.
- Authentication currently uses demo/mock account data and requires production-grade security improvements.
- The taxi-only booking flow has documented implementation limitations.
- This project is an academic prototype, not a production-ready transport booking service.
- ## Application Screenshots

### Login
![Login](docs/screenshots/login.png)

### Bus Search
![Bus Search](docs/screenshots/bus-search.png)

### Bus Results
![Bus Results](docs/screenshots/bus-results.png)

### Seat Selection
![Seat Selection](docs/screenshots/seat-selection.png)

### Taxi Booking
![Taxi Booking](docs/screenshots/taxi-booking.png)

### Booking Confirmation
![Booking Confirmation](docs/screenshots/booking-confirmation.png)

## Future Improvements

- Integrate a real payment gateway.
- Strengthen authentication and authorization.
- Implement complete taxi-only booking.
- Add real-time vehicle tracking.
- Improve route recommendations.
- Add booking history and notifications.

## Documentation

Additional project documentation is available in the `docs/` folder and supporting Markdown files in the repository.

## Author

**Harisekaran G**

B.Tech – Information Technology

GitHub: https://github.com/Harisekaran-G

LinkedIn: https://www.linkedin.com/in/harisekaran-g/
