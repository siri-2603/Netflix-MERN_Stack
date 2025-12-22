import express from 'express';
import cookieParser from 'cookie-parser';
import { errorHandler, notFound } from './Middleware/errorMiddleware.js';
import userRouter from './routes/userRoutes.js';
import listRouter from './routes/listRoutes.js';
import path from 'path';

import dotenv from 'dotenv';
dotenv.config();

import connectDB from './utils/db.js'
connectDB();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api/user',userRouter);
app.use('/api/list',listRouter);

const __dirname = path.resolve();

if(process.env.NODE_ENV == 'production') {
  app.use(express.static(path.join(__dirname, 'frontend', 'clone-app', 'dist')));  

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'clone-app', 'dist', 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('API is running....');
  });
}


app.use(notFound);
app.use(errorHandler);

app.listen(PORT,() => {
  console.log(`Server Started on ${PORT}`)
})
