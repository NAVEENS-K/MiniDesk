# MiniDesk – Support Ticket Management System

A full-stack support ticket management application built using the MERN stack (MongoDB, Express.js, React, and Node.js).

MiniDesk provides a centralized interface for creating, managing, searching, filtering, and tracking support tickets. It includes a dashboard for monitoring ticket statistics and a dedicated interface for managing individual tickets.

---

## Features

### Dashboard
- View total support tickets.
- Monitor open, in-progress, and resolved tickets.
- View ticket priority distribution.
- Display recently created tickets.

### Ticket Management
- Create new support tickets.
- View all tickets.
- View individual ticket details.
- Update ticket status.
- Update ticket priority.
- Delete tickets.

### Search and Filtering
- Search tickets by title.
- Filter tickets by status.
- Filter tickets by priority.
- Combine multiple filters.

### Validation and Error Handling
- Required field validation.
- Minimum title and description length validation.
- Priority and status validation.
- MongoDB ObjectId validation.
- Centralized Express error handling.
- Standardized API response structure.

### User Interface
- Responsive dashboard.
- Ticket listing interface.
- Create ticket form.
- Individual ticket details page.
- Status and priority indicators.
- Loading, error, and empty states.

---

## Technology Stack

### Frontend
- React
- JavaScript
- React Router DOM
- Axios
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB
- dotenv
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman / Thunder Client
- Code0 VS Code Extension

---

## Application Architecture

MiniDesk follows a frontend-backend architecture with a layered backend structure.

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controllers.
4. Controllers handle HTTP requests and responses.
5. Services contain the application and database operations.
6. Mongoose models interact with MongoDB.
7. The backend returns a standardized JSON response.
8. React updates the user interface using the returned data.

### Backend Architecture

The backend separates responsibilities into the following layers:

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business and database operations |
| Models | Define MongoDB document schemas |
| Middleware | Handle validation and errors |
| Config | Manage database configuration |
| Utils | Store reusable utility classes |

---

## Project Structure

```text
MiniDesk/
│
├── backend/
│   ├── config/
│   │   └── database.js
│   │
│   ├── controllers/
│   │   └── ticketController.js
│   │
│   ├── middleware/
│   │   ├── errorMiddleware.js
│   │   ├── validateObjectId.js
│   │   └── validateTicket.js
│   │
│   ├── models/
│   │   └── Ticket.js
│   │
│   ├── routes/
│   │   └── ticketRoutes.js
│   │
│   ├── services/
│   │   └── ticketService.js
│   │
│   ├── utils/
│   │   └── ApiError.js
│   │
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   └── TicketCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Tickets.jsx
│   │   │   ├── CreateTicket.jsx
│   │   │   └── TicketDetails.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   └── package.json
│
├── screenshots/
│
├── .gitignore
└── README.md
```

*Note: Keep this structure synchronized with the actual files in your repository.*

---

## Database Design

MiniDesk uses MongoDB with Mongoose for data modeling.

### Ticket Schema

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique ticket identifier |
| `title` | String | Ticket title |
| `description` | String | Description of the issue |
| `priority` | String | Ticket priority |
| `status` | String | Current ticket status |
| `createdAt` | Date | Ticket creation timestamp |
| `updatedAt` | Date | Last modification timestamp |

### Priority Values

- `LOW`
- `MEDIUM`
- `HIGH`

Default priority: `LOW`

### Status Values

- `OPEN`
- `IN_PROGRESS`
- `RESOLVED`

Default status: `OPEN`

Mongoose timestamps automatically maintain the `createdAt` and `updatedAt` fields.

---

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NAVEENS-K/MiniDesk.git

cd MiniDesk
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own connection string.

For example, use a database name in your connection URI:

```text
mongodb+srv://username:password@cluster.mongodb.net/minidesk?retryWrites=true&w=majority
```

Do not commit your actual `.env` file or database credentials to GitHub.

### 3. Start the Backend Server

```bash
npm run dev
```

The backend should start at:

```text
http://localhost:5000
```

Health check endpoint:

```text
http://localhost:5000/api/health
```

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite. The default is:

```text
http://localhost:5173
```

---

## API Documentation

Base URL:

```text
http://localhost:5000/api
```

### Ticket APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend health |
| POST | `/tickets` | Create a new ticket |
| GET | `/tickets` | Retrieve all tickets |
| GET | `/tickets/:id` | Retrieve a ticket by ID |
| PUT | `/tickets/:id` | Update an existing ticket |
| DELETE | `/tickets/:id` | Delete a ticket |
| GET | `/tickets/stats` | Retrieve dashboard statistics |

### Search and Filtering

The ticket listing endpoint supports query parameters.

| Parameter | Description | Example |
|---|---|---|
| `search` | Search by ticket title | `search=dashboard` |
| `status` | Filter by status | `status=OPEN` |
| `priority` | Filter by priority | `priority=HIGH` |

Example request:

```http
GET /api/tickets?status=OPEN&priority=HIGH
```

Search example:

```http
GET /api/tickets?search=dashboard
```

### Create Ticket Request

Endpoint:

```http
POST /api/tickets
```

Request body:

```json
{
  "title": "Unable to access dashboard",
  "description": "The dashboard is displaying an error when accessing the application.",
  "priority": "HIGH"
}
```

The backend assigns the default status as `OPEN`.

### Update Ticket Request

Endpoint:

```http
PUT /api/tickets/:id
```

Request body:

```json
{
  "title": "Unable to access dashboard",
  "description": "The dashboard is displaying an error when accessing the application.",
  "priority": "MEDIUM",
  "status": "IN_PROGRESS"
}
```

### Standard API Response Structure

Successful response:

```json
{
  "success": true,
  "message": "Ticket created successfully",
  "data": {},
  "errors": null
}
```

Error response:

```json
{
  "success": false,
  "message": "Ticket not found",
  "data": null,
  "errors": null
}
```

Validation errors are returned through the same response structure.

---

## Validation and Error Handling

The backend implements validation at the request and database levels.

### Request Validation
- Ticket title is required.
- Ticket title must contain at least 3 characters.
- Ticket description is required.
- Ticket description must contain at least 10 characters.
- Priority must be LOW, MEDIUM, or HIGH.
- Status must be OPEN, IN_PROGRESS, or RESOLVED.

### Error Handling
- Invalid MongoDB ObjectId handling.
- Missing ticket handling.
- Mongoose validation error handling.
- Invalid JSON request handling.
- Duplicate key error handling.
- Centralized Express error middleware.

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request or validation failure |
| 404 | Resource not found |
| 409 | Duplicate value conflict |
| 500 | Internal server error |

---

## Testing

The application should be tested at both API and frontend integration levels.

### Backend Testing
- Health endpoint.
- Ticket creation.
- Ticket retrieval.
- Ticket updates.
- Ticket deletion.
- Search and filtering.
- Dashboard statistics.
- Invalid request validation.
- Invalid and nonexistent ticket IDs.

### Frontend Testing
- Dashboard statistics display.
- Ticket listing and navigation.
- Ticket creation form.
- Search and filtering.
- Ticket details.
- Status and priority updates.
- Ticket deletion.
- Loading and error states.
- Responsive layouts.

### Integration Testing
- Verify that created tickets are stored in MongoDB.
- Verify that updates persist after refreshing.
- Verify that deleted tickets are removed from MongoDB.
- Verify that dashboard statistics reflect database changes.
- Verify frontend behavior when the backend is unavailable.

**Testing results:** Record the actual test cases executed, their outcomes, and any known failures before submitting the repository.

---

## Screenshots

Screenshots of the application can be added here.

Create a `screenshots/` directory in the repository root.

Suggested screenshots:

### Dashboard

![MiniDesk Dashboard](screenshots/dashboard.png)

### Tickets Listing

![MiniDesk Tickets](screenshots/tickets.png)

### Create Ticket

![MiniDesk Create Ticket](screenshots/create-ticket.png)

### Ticket Details

![MiniDesk Ticket Details](screenshots/ticket-details.png)

Replace these image references with screenshots captured from the final running application.

---

## AI and Code0 Usage

AI tools were used as development assistants during the MiniDesk development process.

They were used to help understand implementation concepts, investigate errors, review code structure, and improve the overall development workflow.

### Code0 VS Code Extension

The Code0 VS Code extension was explored as part of the assessment to evaluate its usefulness during application development.

**Activity 1: Frontend UI Implementation**

- **Objective:** Explore using Code0 to assist with implementing the MiniDesk frontend.
- **Attempt:** Used Code0 to help with frontend UI development.
- **Observation:** The generated frontend implementation did not meet the expected design and implementation quality.
- **Action taken:** Reviewed the generated output instead of accepting it blindly. Continued implementing and refining React components and CSS independently.
- **Outcome:** Maintained control over the frontend structure, styling, and functionality.

**Activity 2: Evaluating Code0 for Frontend Development**

- **Objective:** Evaluate Code0 as a development assistant while working on React components.
- **Attempt:** Explored its usefulness during the frontend development process.
- **Observation:** Its assistance was not sufficiently reliable for the frontend requirements.
- **Action taken:** Continued implementation and debugging independently, using AI explanations to understand the underlying React concepts.
- **Outcome:** The frontend development continued without depending on unverified generated code.

### ChatGPT Assistance

ChatGPT was used for:

- Understanding React hooks and component architecture.
- Understanding Express routes, controllers, services, and middleware.
- Debugging MongoDB connection issues.
- Understanding Mongoose validation and database operations.
- Debugging API integration problems.
- Improving frontend layouts and CSS.
- Reviewing code structure and error handling.
- Preparing technical documentation.

### Independent Verification

AI-generated suggestions were treated as assistance rather than automatically accepted solutions.

The implementation was reviewed and tested during development to understand the code, identify issues, and verify application behavior.

### Development Reflection

AI coding tools can assist with development, but their output requires critical review and independent verification.

During this project, Code0 did not produce the expected quality for the frontend implementation. The development approach was therefore adjusted to prioritize independent implementation, debugging, and understanding rather than relying on generated code.

---

## Limitations and Future Improvements

The current application focuses on essential support-ticket management functionality.

Potential future improvements include:

- User authentication.
- Role-based access control.
- Multiple support agents.
- Ticket assignment.
- Pagination for large ticket collections.
- Real-time notifications.
- Ticket attachments.
- Ticket activity history.
- Advanced reporting and analytics.

These are potential improvements, not claims about existing functionality.

---

## Author

**Naveens K**

GitHub: [NAVEENS-K](https://github.com/NAVEENS-K)

Project Repository: [MiniDesk](https://github.com/NAVEENS-K/MiniDesk)

---

## Acknowledgements

Developed as part of the Software Developer Intern technical assessment for Frigga Cloud Labs.