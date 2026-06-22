# Roomora - Hotel Booking Application

## Overview
Roomora is a full-stack hotel booking application that allows users to discover, review, and book hotels. The platform provides a seamless experience for users to manage their bookings and an admin interface to manage hotel listings.

## Project Features
- **User Authentication:** Secure user registration and login using JWT.
- **Hotel Discovery:** Browse a list of available hotels and view detailed information, including images, descriptions, and amenities.
- **Booking Management:** Users can book hotels for specific dates and view their past and upcoming bookings.
- **Reviews & Comments:** Users can share their experiences by leaving reviews and comments on hotel pages.
- **Admin Dashboard:** A dedicated interface for administrators to manage the platform's content.
- **Media Uploads:** Cloudinary integration for robust and scalable image storage.
- **Responsive Design:** A beautiful, responsive user interface built with Tailwind CSS.

## Technology Stack
- **Frontend:** React, Vite, React Router DOM, Tailwind CSS, Lucide React, Axios, React Hot Toast.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT), Cloudinary, Multer.

## Project Setup

### Prerequisites
- Node.js installed on your machine.
- A MongoDB database (local instance or MongoDB Atlas).
- A Cloudinary account for handling image uploads.

### Environment Variables
You will need to configure environment variables for both the backend and frontend.

**Backend (`backend/.env`):**
Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=5000
MONGODB_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret_key>
CLOUDINARY_CLOUD_NAME=<your_cloudinary_cloud_name>
CLOUDINARY_API_KEY=<your_cloudinary_api_key>
CLOUDINARY_API_SECRET=<your_cloudinary_api_secret>
```

**Frontend:**
Depending on your Vite configuration, you might need a `.env` file in the `frontend` directory if the API URL is dynamically loaded:
```env
VITE_API_URL=http://localhost:5000/api
```

### Installation

1. **Install dependencies:**
   The project is configured with a root `package.json` that includes a `postinstall` script to install both frontend and backend dependencies automatically.
   
   From the root directory, run:
   ```bash
   npm install
   ```
   
   *(Alternatively, you can manually navigate to the `backend` and `frontend` folders and run `npm install` in each).*

### Running the Application

You can easily run both the frontend and backend development servers concurrently from the root directory:

```bash
npm run dev
```

If you prefer to run them separately:

**Run Backend:**
```bash
npm run dev:backend
# or
cd backend && npm run dev
```

**Run Frontend:**
```bash
npm run dev:frontend
# or
cd frontend && npm run dev
```

The frontend will start using Vite (typically on `http://localhost:5173`) and the backend will start on the port specified in your `.env` file (e.g., `http://localhost:5000`).
