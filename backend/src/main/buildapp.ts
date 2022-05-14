import express from 'express';
import { applyMiddlewares } from './applyMiddlewares';
import applyRoutes from './applyRoutes';

export const buildApp = () => {
    const app = express();
    applyMiddlewares(app);
    applyRoutes(app);
    return app;
}