# SwiftParcel — Courier Booking & Tracking System

**CHARUSAT | DEPSTAR | ITUE301 — Advanced Web Development**

A full-stack courier booking and parcel tracking application built using the MERN stack. SwiftParcel allows customers to book and manage parcels while agents manage parcel delivery status and hub operations.

---

## 1. Project Information

| Detail | Information |
|---|---|
| Project Name | SwiftParcel |
| Student Name | Mann Shah |
| Student ID | 24DCE128 |
| Batch | B |
| Institution | CHARUSAT – DEPSTAR |
| Subject | ITUE301 – Advanced Web Development |
| Frontend | React + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT |
| ODM | Mongoose |

## 2. Features

### Customer
- Register and log in securely.
- Book courier parcels.
- View personal parcel bookings.
- Filter parcels by delivery status.
- Cancel parcels that are still in the booked state.
- View parcel tracking information and charges.

### Agent
- Access the Agent Panel.
- Update parcel delivery status.
- Manage hub operational status.
- Progress parcels through the delivery workflow.

### Backend
- JWT-based authentication and role authorization.
- Request validation and centralized error handling.
- MongoDB database integration using Mongoose.
- Hub caching using node-cache.
- Asynchronous parcel notification using Node.js EventEmitter.
- Lazy loading of the Agent Panel in the frontend.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and production build |
| React Router | Client-side navigation |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database models and operations |
| JWT | User authentication |
| bcrypt | Password hashing |
| node-cache | In-memory caching |
| EventEmitter | Asynchronous event handling |

## 4. Project Structure

```text
AWDF/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── package.json
│   └── server.js
│
├── README.md
├── .env.example
└── .gitignore
```

*The structure above describes the intended organization. Refer to the actual repository for the complete file list.*

## 5. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/mann1325/itue301-exam-24DCE128-B.git

cd AWDF
```

Replace `YOUR-GITHUB-USERNAME` with the GitHub account that owns the repository.

### Step 2: Install backend dependencies

```bash
cd backend
npm install
```

### Step 3: Configure backend environment variables

Create a `.env` file inside the backend directory.

Use the actual variable names from `.env.example`.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_private_jwt_secret
```

Never upload your real `.env` file or credentials to GitHub.

### Step 4: Start the backend

```bash
node server.js
```

Alternatively, use the start script defined in `backend/package.json`, if available.

### Step 5: Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Database Setup

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Configure network access.
4. Add the MongoDB connection string to `backend/.env`.
5. Run the existing hub and agent seed scripts if the database has not been initialized.

Use the actual seed scripts included in the backend repository.

## 6. Richardson Maturity Model

**Implemented REST API level: Level 2 — HTTP Verbs and Resources**

The SwiftParcel API follows Level 2 of the Richardson Maturity Model.

It uses:

- Resource-based URLs.
- HTTP methods such as GET, POST and PATCH.
- HTTP response status codes such as 200, 201, 400, 401, 404, 409 and 500 where appropriate.
- JSON request and response bodies.

Example:

```http
POST /api/v1/parcels
GET /api/v1/parcels/my
PATCH /api/v1/parcels/:id/cancel
```

The API does not claim Level 3 because hypermedia controls (HATEOAS) are not part of the documented design.

## 7. API Endpoints

Base URL:

```text
http://localhost:5000/api/v1
```

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/register` | Register a customer |
| POST | `/auth/login` | Authenticate a user |
| GET | `/hubs` | Retrieve available hubs |
| PATCH | `/hubs/:id` | Update hub operational status |
| POST | `/parcels` | Book a new parcel |
| GET | `/parcels/my` | Retrieve the logged-in customer's parcels |
| PATCH | `/parcels/:id/cancel` | Cancel an eligible parcel |
| PATCH | `/parcels/:id/status` | Update parcel delivery status |

Protected endpoints require a valid JWT Bearer token.

## 8. Parcel Pricing

The parcel charge is calculated using the following formula:

```javascript
Math.round(
  (50 + 20 * weightKg) *
  (serviceType === "express" ? 1.5 : 1)
)
```

Example:

For a 2 kg express parcel:

```text
Base charge = 50 + (20 × 2)
            = ₹90

Express charge = 90 × 1.5
               = ₹135
```

## 9. Parcel Delivery Workflow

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

A customer can cancel a parcel only while it is in the booked state.

Agents progress the parcel one status at a time.

## 10. Caching Implementation

SwiftParcel uses `node-cache` to cache hub information.

| Property | Configuration |
|---|---|
| Cache Library | node-cache |
| Cache Key | `hubs:all` |
| TTL | 60 seconds |
| Cache Miss | Data fetched from MongoDB |
| Cache Hit | Cached data returned |
| Invalidation | Successful hub update |

The API response includes the `X-Cache` header.

Example:

```http
X-Cache: MISS
```

```http
X-Cache: HIT
```

### Cache Performance Measurements

Fill this table using actual Postman measurements from your project.

| Test | Response Time |
|---|---:|
| Cache MISS — Test 1 | Pending measurement |
| Cache MISS — Test 2 | Pending measurement |
| Cache MISS — Test 3 | Pending measurement |
| Average MISS | Pending measurement |
| Cache HIT — Test 1 | Pending measurement |
| Cache HIT — Test 2 | Pending measurement |
| Cache HIT — Test 3 | Pending measurement |
| Average HIT | Pending measurement |

**Measurement method:** Send the same GET `/api/v1/hubs` request three times for MISS measurements after clearing or expiring the cache, and three times for HIT measurements while the cached value is still valid.

Use actual recorded response times. Do not enter estimated values.

## 11. Event-Driven Notification

SwiftParcel uses Node.js EventEmitter for parcel booking notifications.

When a parcel is successfully created:

1. The parcel is saved in MongoDB.
2. The `parcel-booked` event is emitted.
3. The notification listener receives the event.
4. The listener simulates notification processing asynchronously.
5. The HTTP response does not wait for notification completion.

Expected execution order:

```text
[NOTIFY] start
POST /api/v1/parcels 201
[NOTIFY] done
```

This demonstrates asynchronous event handling without delaying the parcel booking response until notification processing finishes.

## 12. Frontend Lazy Loading

The Agent Panel is designed to load separately from the main frontend bundle.

React lazy loading and Suspense are used to load the Agent Panel when required.

Example:

```javascript
const AgentPanel = React.lazy(
  () => import("./pages/AgentPanel")
);
```

The actual import path may differ in the implementation.

### Bundle Size Comparison

Fill in this table using the actual Vite production build output.

| Build Asset | Size |
|---|---:|
| Main JavaScript bundle | Pending measurement |
| AgentPanel separate chunk | Pending measurement |
| Total JavaScript output | Pending measurement |

### Network Testing

The frontend is tested using Chrome Developer Tools:

1. Open the Network tab.
2. Select Slow 3G throttling.
3. Navigate to the Agent Panel.
4. Observe the separate JavaScript chunk request.

Record actual build output and network evidence.

## 13. Error Handling

The backend includes centralized error handling for common API and database errors.

| Error | Expected HTTP Status |
|---|---:|
| Invalid request data | 400 |
| Missing or invalid authentication | 401 |
| Resource not found | 404 |
| Duplicate database entry | 409 |
| Unexpected server error | 500 |

The backend handles Mongoose validation errors, duplicate key errors and invalid ObjectId errors.

## 14. Scaling Analysis

The current implementation is designed for a student-level courier booking application.

### Current limitations

**In-memory cache**

The node-cache library stores information inside a single backend process. Multiple server instances would maintain separate cache copies.

**EventEmitter**

EventEmitter operates inside the current Node.js process. Events are not automatically shared across multiple backend instances.

**Database performance**

As parcel records increase, database indexing and query optimization become important.

### Possible future improvements

| Current Implementation | Possible Scaling Solution |
|---|---|
| node-cache | Redis shared cache |
| In-process EventEmitter | RabbitMQ or BullMQ with Redis |
| Single backend instance | Multiple application instances |
| Basic database queries | Optimized indexes and pagination |
| Local development | Cloud deployment |

These are proposed future improvements, not additional technologies claimed as implemented in the current project.

## 15. Testing and Evidence

The following evidence is required for the practical submission:

1. MyParcelsPage with ParcelCards, status badges and filters.
2. Successful parcel booking API response (201).
3. Parcel validation error response (400 or 409).
4. AgentPanel separate chunk and Slow 3G network evidence.
5. Cache MISS and HIT response headers.
6. EventEmitter execution order.
7. Saved Parcel document in MongoDB.

Only actual test results and genuine screenshots should be included.

## 16. Security

- Passwords are hashed before database storage.
- JWT authentication protects authorized routes.
- Environment variables store private configuration.
- `.env` files are excluded from version control.
- Registration does not allow users to assign themselves an agent or admin role.

Never publish database passwords, JWT secrets, API tokens or private credentials.

## 17. Future Scope

- Live parcel tracking.
- Email or SMS notifications.
- Delivery history.
- Improved parcel search.
- Shared caching for multiple backend instances.
- Background job processing.
- Cloud deployment.

## 18. Conclusion

SwiftParcel demonstrates the development of a full-stack courier booking and tracking application using the MERN stack.

The project combines frontend routing, backend REST APIs, database operations, JWT authentication, caching, asynchronous event handling and frontend lazy loading.

It demonstrates how different web development concepts can work together in a practical application.

---

**Developed for CHARUSAT – DEPSTAR**

**ITUE301 | Advanced Web Development**

**Mann Shah | 24DCE128 | Batch B**