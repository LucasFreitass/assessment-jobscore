import { Router } from "express";

import { saveJobs } from "../controllers/jobsController";
import { jobscoreApi } from "../jobscoreApi";

// eslint-disable-next-line @typescript-eslint/naming-convention
export interface JobProps {
  title: string;
  description: string;
  apply_url: string;
  department: string;
  location: string;
  created_on: string;
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export interface JobsProps {
  jobs: JobProps[];
}

export default (router: Router) => {
  router.get("/importJobScore", async (request, response) => {
    try {
      const jobscoreApiResponse = await jobscoreApi.get<JobsProps>("");

      const {
        data: { jobs },
      } = jobscoreApiResponse;

      const filteredData = jobs.map((item) => {
        return {
          title: item.title,
          description: item.description,
          apply_url: item.apply_url,
          department: item.department,
          location: item.location,
          created_on: item.created_on,
        };
      });

      await saveJobs(filteredData);

      response.json(filteredData);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      response.json({ error: error.message });
    }
  });
};
