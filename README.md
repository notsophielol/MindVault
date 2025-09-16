# MindVault 🧠

A modern Personal Knowledge Management System with AI-powered search and intelligent organization.

## Features

- 📝 **Rich Note Editor** - Markdown support with live preview
- 🔍 **AI-Powered Search** - Semantic search across all your notes
- 🏷️ **Smart Tagging** - Automatic tag suggestions and organization
- 📁 **Category Management** - Organize notes into custom categories
- 🔐 **Secure Authentication** - JWT-based user authentication
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🌙 **Dark/Light Mode** - Beautiful themes for any preference
- 📊 **Analytics Dashboard** - Track your knowledge growth

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT tokens
- **AI Search**: OpenAI API integration
- **Deployment**: Docker, Docker Compose

## Quick Start

### Prerequisites

- Node.js 18+ 
- MongoDB
- OpenAI API key (optional, for AI features)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/mindvault.git
cd mindvault
```

2. Install dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. Set up environment variables
```bash
# Backend (.env)
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Frontend (.env)
cp frontend/.env.example frontend/.env
# Edit frontend/.env with your configuration
```

4. Start the development servers
```bash
# Start backend (from backend directory)
npm run dev

# Start frontend (from frontend directory)
npm run dev
```

5. Open your browser to `http://localhost:3000`

## Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build
```

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token

### Notes
- `GET /api/notes` - Get all notes for user
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `GET /api/notes/search` - Search notes with AI

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Screenshots

![Dashboard](screenshots/dashboard.png)
![Note Editor](screenshots/editor.png)
![Search](screenshots/search.png)

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Plugin system for extensions
- [ ] Collaborative editing
- [ ] Export to various formats
- [ ] Offline support with sync
- [ ] Advanced AI features (summarization, insights)

---

Built with ❤️ for knowledge workers and lifelong learners.
