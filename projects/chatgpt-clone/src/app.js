import express from 'express';
import cookieParser from 'cookie-parser';
import { userRouter } from './modules/user/user.route.js';
import { chatRouter } from './modules/chat/chat.route.js';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/v1/auth', userRouter);
app.use('/api/v1/chat', chatRouter);

export default app;