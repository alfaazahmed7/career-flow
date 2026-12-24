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
import applicationRoutes from './routes/application.route.js';
import resourceRoutes from './routes/resource.route.js';
import documentRoutes from './routes/document.route.js';
import interviewRoutes from './routes/interview.route.js';
import overviewRoutes from './routes/overview.route.js';
import analyticsRoutes from './routes/analytics.route.js';
import settingRoutes from './routes/setting.route.js';

// routes
app.use('/api', authRoutes);
app.use('/api', applicationRoutes);
app.use('/api', resourceRoutes);
app.use('/api', documentRoutes);
app.use('/api', interviewRoutes);
app.use('/api', overviewRoutes);
app.use('/api', analyticsRoutes);
app.use('/api', settingRoutes);

// global error handler
app.use(errorMiddleware);

export default app;