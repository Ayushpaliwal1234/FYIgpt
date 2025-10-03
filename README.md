# FYIgpt - AI Chat Application

A full-stack AI chat application built with React and Node.js that provides a ChatGPT-like interface with persistent conversation threads. The application features a modern UI with typing animations and supports multiple AI models through OpenRouter API.

## 🚀 Features

- **Conversational AI**: Chat with AI models using a clean, intuitive interface
- **Thread Management**: Create, view, and delete conversation threads
- **Persistent Storage**: All conversations are stored in MongoDB
- **Typing Animation**: Smooth word-by-word typing effect for AI responses
- **Markdown Support**: Full markdown rendering with syntax highlighting
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Multiple AI Models**: Currently supports Google Gemma through OpenRouter API

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **React Markdown** - Markdown rendering with syntax highlighting
- **React Spinners** - Loading animations
- **UUID** - Unique thread ID generation
- **CSS3** - Custom styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for storing conversations
- **Mongoose** - MongoDB object modeling
- **OpenRouter API** - AI model integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📁 Project Structure

```
gpt/
├── backend/
│   ├── models/
│   │   └── Thread.js          # MongoDB schema for conversation threads
│   ├── routes/
│   │   └── chat.js            # API routes for chat functionality
│   ├── utils/
│   │   └── openai.js          # OpenRouter API integration
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── server.js              # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx        # Main application component
│   │   │   ├── ChatWindow.jsx # Chat interface and input handling
│   │   │   ├── Chat.jsx       # Message display with typing animation
│   │   │   ├── Sidebar.jsx    # Thread history and navigation
│   │   │   └── MyContex.jsx   # React context for state management
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── ChatWindow.css
│   │   │   ├── Chat.css
│   │   │   ├── Sidebar.css
│   │   │   └── index.css
│   │   └── main.jsx           # React app entry point
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- OpenRouter API key

### 1. Clone the Repository
```bash
git clone <repository-url>
cd gpt
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URL=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the backend server:
```bash
npm run dev  # Development mode with nodemon
# or
npm start    # Production mode
```

The backend will run on `http://localhost:8080`

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📖 API Documentation

### Endpoints

#### `GET /api/thread`
- **Description**: Retrieve all conversation threads
- **Response**: Array of threads with threadId and title

#### `GET /api/thread/:threadId`
- **Description**: Get messages from a specific thread
- **Response**: Array of messages in the thread

#### `POST /api/chat`
- **Description**: Send a message and get AI response
- **Body**: 
  ```json
  {
    "threadId": "string",
    "message": "string"
  }
  ```
- **Response**: 
  ```json
  {
    "reply": "AI response string"
  }
  ```

#### `DELETE /api/thread/:threadId`
- **Description**: Delete a specific thread
- **Response**: Success confirmation

## 🎯 Usage

1. **Starting a New Chat**: Click the "New Chat" button in the sidebar
2. **Sending Messages**: Type your message in the input field and press Enter or click send
3. **Viewing History**: Click on any thread in the sidebar to view previous conversations
4. **Deleting Threads**: Click the trash icon next to any thread to delete it

## 🎨 Key Features Explained

### Thread Management
- Each conversation is stored as a thread with a unique ID
- Threads are automatically created when you start a new conversation
- The first message of a thread becomes its title

### AI Integration
- Currently uses Google Gemma model through OpenRouter API
- Easily configurable to use other models (OpenAI GPT, DeepSeek, etc.)
- Error handling for API failures

### Typing Animation
- AI responses are displayed with a word-by-word typing effect
- Enhances user experience and mimics natural conversation flow

### Markdown Support
- Full markdown rendering for AI responses
- Syntax highlighting for code blocks
- Support for lists, links, and formatting

## 🔄 Environment Variables

### Backend (.env)
```env
MONGODB_URL=mongodb://localhost:27017/gpt-chat
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or your preferred MongoDB hosting
2. Deploy to platforms like Heroku, Railway, or Vercel
3. Configure environment variables in your hosting platform

### Frontend Deployment
1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to platforms like Netlify, Vercel, or GitHub Pages
3. Update API endpoints to point to your deployed backend


## 👨‍💻 Author

**Aayush Paliwal**


## 🐛 Known Issues

- Ensure MongoDB connection is stable for thread persistence
- API rate limits may apply depending on your OpenRouter plan
- Large responses may take time to complete the typing animation

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] File upload support for images and documents
- [ ] Voice message integration
- [ ] Multiple AI model selection in UI
- [ ] Export conversations
- [ ] Dark/Light theme toggle
- [ ] Real-time collaboration
- [ ] Search within conversations

**Happy Chatting! 🤖💬**
