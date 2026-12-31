import express from 'express';
import notFound from './api/middlewares/notFound.middleware.js';
import errorHandler from './api/middlewares/errorHandler.middleware.js';
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});


app.use(notFound);
app.use(errorHandler);

export default app;