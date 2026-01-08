# Zoho CRM Clone - API Contracts & Integration Plan

## Overview
This document outlines the API contracts, mocked data replacement strategy, and backend implementation plan for the Zoho CRM system.

## Current Mock Data (to be replaced with actual backend APIs)

### Mock Data Files
- `/app/frontend/src/mock.js` - Contains all mock data for:
  - Users, Contacts, Companies, Opportunities, Activities, Tasks
  - Emails, Social Accounts, Social Posts
  - Dashboard stats and chart data

## API Contracts

### 1. Authentication APIs

#### POST /api/auth/register
- **Request**: `{ name, email, password, role }`
- **Response**: `{ success, user: { id, name, email, role, avatar }, token }`

#### POST /api/auth/login
- **Request**: `{ email, password }`
- **Response**: `{ success, user: { id, name, email, role, avatar }, token }`

#### POST /api/auth/logout
- **Request**: Headers with JWT token
- **Response**: `{ success, message }`

### 2. Contacts APIs

#### GET /api/contacts
- **Query**: `?search=<term>&status=<status>&page=<num>&limit=<num>`
- **Response**: `{ contacts: [...], total, page, pages }`

#### POST /api/contacts
- **Request**: `{ name, email, phone, company, jobTitle, address }`
- **Response**: `{ success, contact: {...} }`

#### PUT /api/contacts/:id
- **Request**: `{ name, email, phone, company, jobTitle, address }`
- **Response**: `{ success, contact: {...} }`

#### DELETE /api/contacts/:id
- **Response**: `{ success, message }`

### 3. Companies APIs

#### GET /api/companies
- **Query**: `?search=<term>&page=<num>&limit=<num>`
- **Response**: `{ companies: [...], total, page, pages }`

#### POST /api/companies
- **Request**: `{ name, industry, website, phone, address, employees, revenue }`
- **Response**: `{ success, company: {...} }`

#### PUT /api/companies/:id
- **Request**: Company fields
- **Response**: `{ success, company: {...} }`

#### DELETE /api/companies/:id
- **Response**: `{ success, message }`

### 4. Opportunities/Pipeline APIs

#### GET /api/opportunities
- **Query**: `?stage=<stage>&page=<num>&limit=<num>`
- **Response**: `{ opportunities: [...], total, pipelineValue }`

#### POST /api/opportunities
- **Request**: `{ title, company, amount, stage, probability, closeDate, owner, contact }`
- **Response**: `{ success, opportunity: {...} }`

#### PUT /api/opportunities/:id
- **Request**: Opportunity fields
- **Response**: `{ success, opportunity: {...} }`

#### PATCH /api/opportunities/:id/stage
- **Request**: `{ stage }`
- **Response**: `{ success, opportunity: {...} }`

#### DELETE /api/opportunities/:id
- **Response**: `{ success, message }`

### 5. Activities APIs

#### GET /api/activities
- **Query**: `?type=<type>&contactId=<id>&page=<num>&limit=<num>`
- **Response**: `{ activities: [...], total }`

#### POST /api/activities
- **Request**: `{ type, title, contact, description, duration }`
- **Response**: `{ success, activity: {...} }`

### 6. Tasks APIs

#### GET /api/tasks
- **Query**: `?status=<status>&assignedTo=<user>&page=<num>&limit=<num>`
- **Response**: `{ tasks: [...], total, stats: {...} }`

#### POST /api/tasks
- **Request**: `{ title, description, dueDate, priority, assignedTo, contact }`
- **Response**: `{ success, task: {...} }`

#### PATCH /api/tasks/:id/complete
- **Request**: `{ status }`
- **Response**: `{ success, task: {...} }`

#### DELETE /api/tasks/:id
- **Response**: `{ success, message }`

### 7. Email Integration APIs (Mocked)

#### GET /api/emails
- **Query**: `?read=<bool>&starred=<bool>&page=<num>&limit=<num>`
- **Response**: `{ emails: [...], total }`

#### POST /api/emails/send
- **Request**: `{ to, subject, body }`
- **Response**: `{ success, message }`

#### POST /api/emails/sync
- **Response**: `{ success, synced: <count> }`

### 8. Social Media APIs (Mocked)

#### GET /api/social/accounts
- **Response**: `{ accounts: [...] }`

#### POST /api/social/accounts/connect
- **Request**: `{ platform, credentials }`
- **Response**: `{ success, account: {...} }`

#### GET /api/social/posts
- **Query**: `?platform=<platform>&scheduled=<bool>`
- **Response**: `{ posts: [...] }`

#### POST /api/social/posts/publish
- **Request**: `{ platform, content }`
- **Response**: `{ success, post: {...} }`

#### POST /api/social/posts/schedule
- **Request**: `{ platform, content, scheduledFor }`
- **Response**: `{ success, post: {...} }`

#### GET /api/social/analytics
- **Response**: `{ totalFollowers, engagementRate, postsPublished, platformPerformance: [...] }`

### 9. Reports APIs

#### GET /api/reports
- **Response**: `{ reports: [...] }`

#### POST /api/reports
- **Request**: `{ name, type, frequency }`
- **Response**: `{ success, report: {...} }`

#### GET /api/reports/:id
- **Response**: `{ report: {...}, data: {...} }`

### 10. Dashboard APIs

#### GET /api/dashboard/stats
- **Response**: `{ totalContacts, totalCompanies, activeDeals, revenue, pipelineValue, tasksCompleted }`

#### GET /api/dashboard/charts
- **Response**: `{ salesTrend: [...], pipelineByStage: [...], dealsByOwner: [...] }`

## MongoDB Collections

### users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (Admin/Manager/Sales Rep),
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

### contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  company: String,
  jobTitle: String,
  address: String,
  status: String,
  userId: ObjectId (ref: users),
  createdAt: Date,
  lastContact: Date,
  updatedAt: Date
}
```

### companies
```javascript
{
  _id: ObjectId,
  name: String,
  industry: String,
  website: String,
  phone: String,
  address: String,
  employees: Number,
  revenue: String,
  userId: ObjectId (ref: users),
  createdAt: Date,
  updatedAt: Date
}
```

### opportunities
```javascript
{
  _id: ObjectId,
  title: String,
  company: String,
  amount: Number,
  stage: String,
  probability: Number,
  closeDate: Date,
  owner: String,
  contact: String,
  userId: ObjectId (ref: users),
  createdAt: Date,
  updatedAt: Date
}
```

### activities
```javascript
{
  _id: ObjectId,
  type: String (email/call/meeting/note),
  title: String,
  contact: String,
  description: String,
  duration: String,
  date: Date,
  userId: ObjectId (ref: users),
  createdAt: Date
}
```

### tasks
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  dueDate: Date,
  priority: String (High/Medium/Low),
  status: String (Todo/In Progress/Completed),
  assignedTo: String,
  contact: String,
  userId: ObjectId (ref: users),
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Integration Plan

### Files to Update for Backend Integration

1. **Authentication Context** (`/app/frontend/src/contexts/AuthContext.js`)
   - Replace mock login/register with actual API calls
   - Add JWT token management
   - Add token refresh logic

2. **Contacts Page** (`/app/frontend/src/pages/Contacts/Contacts.jsx`)
   - Replace `mockContacts` with API calls
   - Add pagination
   - Implement real-time CRUD operations

3. **Companies Page** (`/app/frontend/src/pages/Companies/Companies.jsx`)
   - Replace `mockCompanies` with API calls
   - Implement CRUD operations

4. **Opportunities Page** (`/app/frontend/src/pages/Opportunities/Opportunities.jsx`)
   - Replace `mockOpportunities` with API calls
   - Implement drag-and-drop stage updates with API
   - Add real-time pipeline calculations

5. **Activities Page** (`/app/frontend/src/pages/Activities/Activities.jsx`)
   - Replace `mockActivities` with API calls
   - Implement activity logging

6. **Tasks Page** (`/app/frontend/src/pages/Tasks/Tasks.jsx`)
   - Replace `mockTasks` with API calls
   - Implement task completion toggle with API

7. **Dashboard Page** (`/app/frontend/src/pages/Dashboard/Dashboard.jsx`)
   - Replace mock stats and chart data with API calls
   - Add real-time data refresh

8. **Emails Page** (`/app/frontend/src/pages/Emails/Emails.jsx`)
   - Mock integration remains for now
   - Can be enhanced later with actual OAuth integration

9. **Social Media Page** (`/app/frontend/src/pages/SocialMedia/SocialMedia.jsx`)
   - Mock integration remains for now
   - Can be enhanced later with actual social media APIs

10. **Reports Page** (`/app/frontend/src/pages/Reports/Reports.jsx`)
    - Replace mock reports with API calls
    - Implement report generation and export

### API Service Layer

Create `/app/frontend/src/services/api.js`:
- Centralized API client with axios
- Request/response interceptors for JWT
- Error handling
- Base URL configuration from env

### State Management

- Continue using React Context for authentication
- Add React Query for server state management (optional enhancement)
- Local state for UI interactions

## Backend Implementation Steps

1. **Setup**
   - JWT authentication middleware
   - MongoDB models
   - Error handling middleware
   - Input validation with Pydantic

2. **Authentication Module**
   - User registration with password hashing
   - Login with JWT generation
   - Protected route middleware

3. **CRUD Modules**
   - Contacts CRUD
   - Companies CRUD
   - Opportunities CRUD with stage management
   - Activities CRUD
   - Tasks CRUD with completion toggle

4. **Dashboard Module**
   - Aggregation queries for stats
   - Chart data generation

5. **Reports Module**
   - Saved reports CRUD
   - Data aggregation for reports

6. **Mock Integrations**
   - Email endpoints (mocked responses)
   - Social media endpoints (mocked responses)

## Testing Strategy

1. **Backend Testing**
   - Test all CRUD operations
   - Test authentication flow
   - Test data validation
   - Test aggregation queries

2. **Frontend Integration Testing**
   - Test API integration
   - Test error handling
   - Test loading states
   - Test CRUD operations from UI

3. **End-to-End Testing**
   - Test complete user flows
   - Test drag-and-drop functionality
   - Test form submissions
   - Test navigation

## Notes

- Email and Social Media integrations are MOCKED for MVP
- Real OAuth integrations can be added in future iterations
- All data is user-scoped (filtered by userId)
- Implement proper error handling and loading states
- Add pagination for list endpoints
- Use transactions for complex operations
