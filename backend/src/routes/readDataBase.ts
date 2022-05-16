import { Router } from "express";

import Job from "../models/jobs";

export default (router: Router) => {
  router.get("/", async (request, response) => {
    try {
      const jobs = await Job.find({});
      response.json(jobs);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      response.json({ error: error.message });
    }
  });
};
