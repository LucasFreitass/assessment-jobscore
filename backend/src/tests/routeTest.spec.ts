/* eslint-disable import/no-extraneous-dependencies */

import { Express } from "express";
import request from "supertest";

import { connectToMongoDB } from "../database";
import { buildApp } from "../main/buildapp";

describe("Create route", () => {
  let app: Express;
  beforeAll(async () => {
    await connectToMongoDB();
    app = buildApp();
  });
  it("name of test", async () => {
    const response = await request(app).get("/importJobScore");
    expect(response.statusCode).toEqual(200);
    expect(response.body).toBeDefined();
  });
});
