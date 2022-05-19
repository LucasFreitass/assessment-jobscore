// eslint-disable-next-line import/no-extraneous-dependencies
import request from "supertest";

import { buildApp } from "../main/buildapp";

jest.setTimeout(100000);

const job = {
  title: "test title",
  description: "test description",
  apply_url: "test apply",
  department: "test department",
  location: "test location",
  created_on: "test created",
};
describe("Create route", () => {
  it("name of test", async () => {
    const response = await request(buildApp).get("/importJobScore");
    expect(response.statusCode).toEqual(200);
    expect(response.body).toEqual(job);
  });
});
