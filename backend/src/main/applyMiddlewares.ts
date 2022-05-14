import express, { Express } from 'express';
import cors from 'cors';

export const applyMiddlewares =  (app: Express) => {
    app.use(express.json());
    app.use(cors());
}