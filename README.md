# File Upload & Download System

A full-stack web application for managing property listings with comprehensive file upload and download capabilities, built with Node.js and MongoDB.

## Description

This project is a property management system (similar to Airbnb) that allows users to browse, list, and manage properties. It features secure user authentication, session management, and robust file handling for property images. The application supports both admin and regular user roles with different access levels.

## Features

- **User Authentication**: Secure login/logout with session management using MongoDB sessions
- **Property Management**:
  - Browse property listings
  - View detailed property information
  - Admin panel for adding/editing properties
- **File Upload System**:
  - Multi-image upload support (up to 5 images per property)
  - Image validation (PNG, JPG, JPEG)
  - Secure file storage with unique filenames
- **File Download**: Protected file download routes with authentication
- **Role-Based Access**: Separate admin and user interfaces
- **Responsive Design**: Built with TailwindCSS for modern, responsive UI

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: express-session with connect-mongodb-session
- **File Handling**: Multer for multipart/form-data
- **Template Engine**: EJS
- **Styling**: TailwindCSS
- **Validation**: express-validator
- **Security**: bcryptjs for password hashing

## Installation

1. **Clone the repository**

   ```bash
   git clone <your-repository-url>
   cd "9.File Upload & Download"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env`
   - Update the `MONGO_URL` with your MongoDB connection string

   ```bash
   cp .env.example .env
   ```

4. **Create uploads directory**
   ```bash
   mkdir -p uploads/images
   ```

## How to Run

**Development Mode** (with auto-reload and TailwindCSS watch):

```bash
npm start
```

This command runs both the Node.js server (with nodemon) and TailwindCSS compiler concurrently.

**Alternative - Run separately**:

```bash
# Terminal 1 - Run server
nodemon app.js

# Terminal 2 - Compile TailwindCSS
npm run tailwind
```

The application will be available at `http://localhost:3005`

## Project Structure

```
├── controllers/       # Request handlers
├── models/           # Mongoose schemas
├── routes/           # Express routes
├── views/            # EJS templates
├── public/           # Static files (CSS, JS)
├── uploads/          # User-uploaded files
├── utils/            # Utility functions
└── app.js           # Application entry point
```

## Environment Variables

- `MONGO_URL`: MongoDB connection string (required)

## Author

Sundar Solanki

## License

ISC
