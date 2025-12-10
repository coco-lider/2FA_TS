import express, { Application } from 'express';
import c from 'config';
import { dbConnect } from './lib/db.connect';
import mainRouter from './routes/main.router';

dbConnect().catch(err => {
    console.log(err);
    process.exit(1);
});



const app: Application = express();
const port = c.get("PORT") as number;

app.use(express.json());
app.use('/api', mainRouter);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});