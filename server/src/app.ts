import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';
import errorMiddleware from './middlewares/error.middleware.js';

const app = express();
app.use(cors({
    origin: process.env.NEXT_CLIENT_URL,
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Career-Flow server is running properly')
});

// route imports
import authRoutes from './routes/auth.route.js';
import applicationRoutes from './routes/application.routes.js';

// routes
app.use('/api/auth', authRoutes);
app.use('/api', applicationRoutes);

// global error handler
app.use(errorMiddleware);

export default app;