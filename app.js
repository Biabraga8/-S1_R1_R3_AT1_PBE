import express from 'express';
import cors from 'cors';
import ProductRoutes from './routes/product.routes.js'
import erroHandler from './middlewares/errorHandler.js';
import CategoryRoutes from './routes/category.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

//http://localhost:3000/produtos
app.use("/produtos", ProductRoutes);

app.use("/categoria", CategoryRoutes);

app.use(erroHandler);

export default app;
