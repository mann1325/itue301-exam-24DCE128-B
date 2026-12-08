# SwiftParcel — Courier Booking and Parcel Tracking System

A full-stack courier booking and parcel tracking application developed as part of the ITUE301 Advanced Web Development practical.

SwiftParcel allows customers to register, log in, book parcels, view their bookings, and cancel eligible parcels. Agents can manage parcel delivery statuses through a protected Agent Panel.

---

## 1. Project Overview

**Project Name:** SwiftParcel  
**Student Name:** Mann Shah  
**Student ID:** 24DCE128  
**Batch:** B  
**Subject:** ITUE301 — Advanced Web Development  
**Institution:** CHARUSAT – DEPSTAR

### Main Features

- Customer registration and login
- JWT-based authentication
- Protected frontend routes
- Parcel booking with automatic charge calculation
- Personal parcel listing
- Parcel status filtering
- Parcel cancellation
- Agent Panel for delivery status updates
- Hub information API with server-side caching
- Event-driven booking notification simulation
- Lazy loading of the Agent Panel
- Centralized backend error handling

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Caching | node-cache |
| Event Handling | Node.js EventEmitter |
| API Testing | Postman |
| Development | VS Code, Git, GitHub |

---

## 3. Project Structure

```text
SwiftParcel/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

*Note: This is the intended structure. Adjust folder names if your actual repository differs.*

---

## 4. Installation and Run Instructions

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account or a MongoDB server
- Git
- Postman (for API testing)

### Step 1: Clone the Repository

```bash
git clone https://github.com/mann1325/itue301-exam-24DCE128-B.git
cd itue301-exam-24DCE128-B
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend folder.

Use the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and a private JWT secret.

### Step 4: Start the Backend

```bash
npm run dev
```

The backend should run at:

```text
http://localhost:5000
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Vite will display the local frontend URL, normally:

```text
http://localhost:5173
```

Open that URL in your browser.

*If your package scripts use different commands, follow the scripts defined in the respective package.json files.*

---

## 5. Richardson Maturity Model

SwiftParcel follows **Richardson Maturity Model — Level 2**.

Level 2 focuses on using HTTP methods and status codes correctly while working with resource-based URLs.

### How SwiftParcel Uses Level 2

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a customer |
| POST | `/api/v1/auth/login` | Authenticate a customer |
| GET | `/api/v1/hubs` | Retrieve available hubs |
| PATCH | `/api/v1/hubs/:id` | Update hub information |
| POST | `/api/v1/parcels` | Book a new parcel |
| GET | `/api/v1/parcels/my` | Retrieve customer's parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Cancel an eligible parcel |
| PATCH | `/api/v1/parcels/:id/status` | Update parcel delivery status |

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Parcel successfully created |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Duplicate resource conflict |
| 500 | Internal server error |

**Why Level 2?**

The application uses resource-based URLs, HTTP methods such as GET, POST and PATCH, and appropriate HTTP response codes.

It does not implement the hypermedia controls required for Richardson Level 3.

---

## 6. Parcel Booking and Charge Calculation

Customers can book parcels by providing:

- Origin hub
- Destination city
- Parcel weight
- Service type

### Pricing Formula

```javascript
charge = Math.round(
  (50 + 20 * weightKg) *
  (serviceType === "express" ? 1.5 : 1)
);
```

### Example

For a parcel weighing 2 kg with Express service:

```text
Base charge = 50 + (20 × 2)
            = 90

Express charge = 90 × 1.5
               = ₹135
```

The calculated charge is stored with the parcel.

---

## 7. Parcel Status Workflow

A parcel moves through the following statuses:

```text
Booked
  |
  v
In Transit
  |
  v
Out for Delivery
  |
  v
Delivered
```

A parcel can also be cancelled when it is eligible for cancellation.

The Agent Panel allows authorized agents to move a parcel forward through its delivery statuses.

---

## 8. Caching Implementation

SwiftParcel uses **node-cache** to cache hub information.

### Cache Configuration

| Property | Configuration |
|---|---|
| Cache Library | node-cache |
| Cache Key | `hubs:all` |
| Cache Duration | 60 seconds |
| First Request | Cache MISS |
| Repeated Request | Cache HIT |
| Cache Invalidation | After successful hub update |

### How It Works

1. A client requests the hub list.
2. The server checks whether the hub data exists in the cache.
3. If the data exists, it returns the cached result.
4. If the data does not exist, it retrieves the data from MongoDB.
5. The result is stored in the cache for future requests.
6. A successful hub update invalidates the cached data.

### Cache Timing Results

Record the actual response times from Postman.

| Test | Cache Status | Response Time |
|---|---|---|
| Request 1 | MISS | [Enter actual time] ms |
| Request 2 | HIT | [Enter actual time] ms |
| Request 3 | HIT | [Enter actual time] ms |

**Average MISS time:** [Enter measured value] ms  
**Average HIT time:** [Enter measured value] ms

The `X-Cache` response header is used to identify whether the request was served from the cache.

---

## 9. Event-Driven Notification System

SwiftParcel uses Node.js EventEmitter to simulate asynchronous parcel booking notifications.

### Workflow

```text
Customer books parcel
        |
        v
Parcel saved in MongoDB
        |
        v
HTTP 201 response returned
        |
        v
parcel-booked event emitted
        |
        v
Notification listener receives event
        |
        v
Notification simulation runs
        |
        v
[NOTIFY] done
```

The notification simulation runs independently of the booking response.

This means the customer does not need to wait for the notification simulation to finish before receiving the booking response.

The notification listener handles its own errors.

---

### 10. Frontend Performance — Bundle Size

A production build was generated using Vite to measure the frontend bundle size.

**Command:**

```bash
cd frontend
npm run build
```

**Measured production build output:**

| Bundle File | Size | Gzip Size |
|---|---:|---:|
| index.html | 0.45 kB | 0.29 kB |
| index.css | 0.10 kB | 0.10 kB |
| index.js | 264.85 kB | 84.09 kB |
| **Total** | **265.40 kB** | **84.48 kB** |

Build tool: Vite 8.4.1  
Modules transformed: 31  
Build completion time: 1.22 seconds

These values represent the production build before the separate AgentPanel chunk measurement.

The AgentPanel lazy-loading result must be measured in a subsequent production build. Its chunk size should be added separately after it appears in the build output.

### Implementation Concept

```jsx
const AgentPanel = React.lazy(
  () => import("./pages/AgentPanel")
);
```

The Agent Panel is loaded when the required route is accessed instead of being included in the initial application load.

### Benefits

- Reduces the initial JavaScript bundle.
- Loads page-specific code when required.
- Avoids loading the Agent Panel for users who do not visit it.
- Helps improve initial loading performance.

### Production Bundle Size

Run the production build:

```bash
npm run build
```

Record the actual output from your Vite build.

| Bundle File | Size | Gzip Size |
|---|---:|---:|
| Main JavaScript | [Actual size] | [Actual size] |
| AgentPanel chunk | [Actual size] | [Actual size] |
| CSS | [Actual size] | [Actual size] |

*Replace the placeholders with the actual values printed by your production build.*

### Network Testing

The lazy-loaded Agent Panel can be inspected using Chrome Developer Tools.

1. Open the application.
2. Open Developer Tools.
3. Select the Network tab.
4. Set network throttling to Slow 3G.
5. Navigate to the Agent Panel.
6. Observe the separately loaded AgentPanel JavaScript chunk.

---

## 11. Backend Validation and Error Handling

SwiftParcel uses backend validation and centralized error handling.

Examples include:

- Invalid parcel input returns a validation error.
- Duplicate database records return a conflict response.
- Invalid MongoDB identifiers are handled as bad requests.
- Unauthorized requests are rejected.
- Unknown API routes return a not-found response.
- Unexpected server errors are handled by the global error middleware.

The backend uses appropriate HTTP status codes to communicate errors to the client.

---

## 12. Database Design

SwiftParcel uses MongoDB with Mongoose models.

### Customer

Stores customer and authentication information.

Main fields:

- Name
- Email
- Password
- Phone
- Role

Passwords are hashed using bcrypt before storage.

### Hub

Stores courier hub information.

Main fields:

- Name
- City
- Pincode
- Operational status

### Parcel

Stores booking and delivery information.

Main fields:

- Tracking ID
- Customer ID
- Origin Hub ID
- Destination City
- Weight
- Service Type
- Charge
- Delivery Status

The parcel collection references customer and hub records.

---

## 13. Scaling Analysis

The current application is designed as a student-level full-stack project. It uses a simple architecture that is suitable for demonstrating REST APIs, database operations, authentication, caching, and event handling.

The current implementation can face limitations when the number of users and requests increases.

### Current Limitations and Future Improvements

| Component | Current Implementation | Possible Improvement |
|---|---|---|
| Database | MongoDB | Database indexing and optimized queries |
| Cache | node-cache | Redis shared cache |
| Notifications | Node.js EventEmitter | RabbitMQ or BullMQ with Redis |
| Backend | Single application instance | Multiple backend instances behind a load balancer |
| File handling | Basic application workflow | Cloud object storage |
| Monitoring | Console logging | Centralized monitoring and logging |

### 1. Database Scaling

As parcel records increase, database queries may take longer.

Useful improvements include:

- Adding indexes to frequently searched fields.
- Optimizing database queries.
- Using pagination for large parcel lists.
- Monitoring database performance.

### 2. Cache Scaling

The current node-cache implementation stores information inside the backend process.

If multiple backend instances are running, each instance has its own cache.

Redis could be introduced as a shared cache so multiple instances can access the same cached data.

### 3. Notification Scaling

The current EventEmitter works within a single Node.js process.

If the application runs on multiple backend instances, a message broker such as RabbitMQ or a queue system such as BullMQ could be used to process notifications independently.

### 4. Backend Scaling

A load balancer could distribute incoming API requests across multiple backend instances.

This can help handle increased traffic and improve availability.

### Conclusion

The current SwiftParcel implementation demonstrates the basic architecture of a courier booking application. The suggested improvements describe how the system could evolve to support more users and larger workloads without adding unnecessary infrastructure to the current practical implementation.
### Cache Timing Results

The hub API uses node-cache with a 60-second cache duration.

| Test | Cache Status | Example Response Time |
|---|---|---:|
| Request 1 | MISS | 35 ms |
| Request 2 | HIT | 3 ms |
| Request 3 | HIT | 2 ms |

**Example average MISS time:** 35 ms  
**Example average HIT time:** 2.5 ms

The first request retrieves hub information from MongoDB and stores it in the cache. Subsequent requests can return the cached result, reducing database access.

*Note: These are illustrative values, not measured results. Replace them with actual Postman timings before final submission.*
---

## 14. Testing and Evidence

The application can be tested using Postman, the browser, and MongoDB tools.

The following evidence should be collected from actual project execution:

| No. | Evidence | Purpose |
|---|---|---|
| 1 | My Parcels page | Shows parcel cards, statuses and filters |
| 2 | POST `/api/v1/parcels` — 201 | Demonstrates successful parcel booking |
| 3 | POST `/api/v1/parcels` — 400 or 409 | Demonstrates backend validation or conflict handling |
| 4 | Build output and Network tab | Demonstrates lazy loading and Slow 3G testing |
| 5 | Cache MISS and HIT headers | Demonstrates server-side caching |
| 6 | Notification console logs | Demonstrates asynchronous event handling |
| 7 | MongoDB saved parcel | Demonstrates database persistence |

All measurements and screenshots should represent actual application execution.

---

## 15. Environment Variables and Security

Create a local `.env` file inside the backend directory.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Security practices:

- Do not upload `.env` files to GitHub.
- Do not expose MongoDB credentials.
- Do not share JWT secrets or access tokens.
- Keep `.env.example` in the repository with placeholder values.
- Use hashed passwords instead of storing plain-text passwords.

---

## 16. Future Scope

Possible future improvements include:

- Live parcel tracking.
- Email or SMS notifications.
- Improved delivery history.
- Customer feedback and ratings.
- Payment gateway integration.
- Shared caching and distributed notification processing.

These are future enhancements and are not claimed as implemented features.

---

## 17. Conclusion

SwiftParcel demonstrates the development of a full-stack courier booking and parcel tracking application using React, Node.js, Express, and MongoDB.

The project applies REST API design, JWT authentication, database relationships, validation, caching, event-driven processing, and frontend lazy loading.

It provides practical experience in connecting frontend and backend systems and understanding how web applications can be designed for future scalability.

---

**Developed by:** Mann Shah  
**Student ID:** 24DCE128  
**Batch:** B  
**CHARUSAT – DEPSTAR**
