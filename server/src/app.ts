import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors({
    origin: process.env.NEXT_CLIENT_URL,
    credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Career-Flow server is running properly')
});

export default app;