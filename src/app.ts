import bodyParser from 'body-parser';
import express, { type Request, type Response } from 'express';
import { StatusCodes } from 'http-status-codes';

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (_req: Request, res: Response) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Server is up and running.',
    time: new Date().toDateString(),
    status: StatusCodes.OK,
  });
});

export default app;
