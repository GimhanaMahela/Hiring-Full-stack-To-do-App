# Full Stack TODO App - Monorepo

A modern full-stack TODO application built with React, Node.js, TypeScript, and MongoDB. This monorepo uses pnpm for efficient package management and workspace orchestration.

## 🏗️ Architecture

- **Frontend**: React 19 + TypeScript + Material-UI
- **Backend**: Node.js + Express + TypeScript + MongoDB
- **Package Manager**: npm (workspace management)
- **Database**: MongoDB with Mongoose ODM

## 📁 Project Structure

```
hiring-fullstack-todo/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── styles/         # Global styles & theme
│   │   └── types/          # TypeScript types
│   └── package.json
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   └── types/          # TypeScript types
│   └── package.json
├── client/                 # React frontend (continued)
├── package.json           # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm (comes with Node.js)
- MongoDB (local or cloud instance)

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd hiring-fullstack-todo
   npm run install:all
   ```

2. **Setup environment variables:**
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your MongoDB connection string
   ```

3. **Start development servers:**
   ```bash
   # Start both client and server
   npm run dev

   # Or start individually:
   npm run dev:client  # React dev server (port 3000)
   npm run dev:server  # Node.js dev server (port 5000)
   ```

## 📜 Available Scripts

### Root Level Scripts
```bash
npm run dev          # Start both client & server in development
npm run build        # Build both client & server for production
npm run start        # Start both client & server in production
npm run install:all  # Install all dependencies
```

### Client Scripts
```bash
cd client && npm run dev     # Start React development server
cd client && npm run build   # Build for production
cd client && npm run start   # Serve production build
cd client && npm run clean   # Clean build artifacts
```

### Server Scripts
```bash
cd server && npm run dev     # Start with nodemon (hot reload)
cd server && npm run build   # Compile TypeScript
cd server && npm run start   # Start production server
cd server && npm run clean   # Clean dist folder
```

## 🔧 Configuration

### Environment Variables

**Server (.env):**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todo-app
NODE_ENV=development
```

**Client:**
The client automatically detects the server URL. For production, set:
```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

## 🌟 Features

- ✅ **Complete CRUD Operations**: Create, Read, Update, Delete todos
- ✅ **Task Filtering**: All, Pending, Completed views
- ✅ **Real-time Updates**: Changes reflect immediately
- ✅ **Responsive Design**: Material-UI components
- ✅ **TypeScript**: Full type safety
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Loading States**: User feedback during operations
- ✅ **Monorepo**: Efficient workspace management with pnpm

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Material-UI** - Component library
- **Axios** - HTTP client
- **React Scripts** - Build tooling

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM

### Development
- **pnpm** - Package manager & monorepo tool
- **Nodemon** - Development server
- **ESLint** - Code linting
- **Concurrently** - Run multiple commands

## 📡 API Endpoints

```
GET    /api/todos           # Get all todos
POST   /api/todos           # Create new todo
PUT    /api/todos/:id       # Update todo
PATCH  /api/todos/:id/done  # Toggle completion
DELETE /api/todos/:id       # Delete todo
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -am 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.