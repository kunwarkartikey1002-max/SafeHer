const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const http = require('http');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io integration
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? 'https://yourdomain.com' : 'http://localhost:5173',
    methods: ['GET', 'POST'],
  },
});

app.set('io', io);

// Socket.io connection logic
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // User joins their specific room for targeted updates
  socket.on('join_user_room', (userId) => {
    socket.join(`user_${userId}`);
    console.log(`Socket ${socket.id} joined room user_${userId}`);
  });

  // Police/Admin join dispatch room
  socket.on('join_police_dispatch', () => {
    socket.join('police_dispatch');
    console.log(`Police Socket ${socket.id} joined dispatch room`);
  });

  // Continuous live location updates from user during SOS
  socket.on('update_live_location', (data) => {
    // data: { userId, alertId, coordinates: [lng, lat] }
    // Broadcast to police dispatch and anyone listening to this specific alert
    io.to('police_dispatch').emit('user_moved', data);
    console.log(`Location update from user ${data.userId}: ${data.coordinates}`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Middleware setup
app.use(express.json()); // Body parser
app.use(cookieParser()); // Cookie parser
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? 'https://yourdomain.com' : 'http://localhost:5173',
  credentials: true,
})); // Enable CORS
app.use(helmet()); // Set security headers

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev')); // Logging
}

// Default route
app.get('/', (req, res) => {
  res.send('SafeHer API is running...');
});

// API Routes
app.use('/api/auth', authRoutes);

// Error Handling Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
