import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { registerSocketHandlers } from './socket/handlers';
import { matchSimulator } from './services/matchSimulator';

dotenv.config();

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:3000' }));
app.use(express.json());
app.use('/api', routes);

// Health check
app.get('/health', (_, res) => res.json({ status: 'ok', service: 'APL Coaching Simulator' }));

// Register Socket.io handlers
registerSocketHandlers(io);

// Auto-start the match simulation when the server boots
matchSimulator.start();

const PORT = process.env.PORT ?? 3001;
httpServer.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║   🏏 APL Coaching Simulator Backend       ║
  ║   Running on http://localhost:${PORT}         ║
  ╚═══════════════════════════════════════════╝
  `);
});

export { io };
