import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { auth } from './src/middleware/auth.js';
import routes from './src/routes/index.js';
import { connectMongo } from './src/config/mongo.js';


const start = async () => {
    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true })); // built-in URL-encoded parser

    app.set('trust proxy', 1);

    app.use('/public', express.static('public'));

    // app.use(auth);

    app.use('/api', routes);
    await connectMongo(process.env.MONGO_URI);
    app.listen(process.env.PORT || 4000, () =>
        console.log(`API running on :${process.env.PORT || 4000}`)
    );
};
start();
