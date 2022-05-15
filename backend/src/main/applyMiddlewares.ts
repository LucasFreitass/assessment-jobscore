import cors from "cors";
import express, { Express } from "express";

export const applyMiddlewares = (app: Express) => {
  app.use(express.json());
  app.use(cors());
};
