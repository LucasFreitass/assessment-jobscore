import cors from "cors";
import express, { Express } from "express";
import swaggerUi from "swagger-ui-express";

import swaggerFile from "../swagger.json";

export const applyMiddlewares = (app: Express) => {
  app.use(express.json());
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));
  app.use(cors());
};
