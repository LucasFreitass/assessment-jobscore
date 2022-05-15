"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _jobsController = require("../controllers/jobsController");

var _jobscoreApi = require("../jobscoreApi");

var _default = router => {
  router.get("/importJobScore", async (request, response) => {
    try {
      const jobscoreApiResponse = await _jobscoreApi.jobscoreApi.get("");
      const {
        data: {
          jobs
        }
      } = jobscoreApiResponse;
      const filteredData = jobs.map(item => {
        return {
          title: item.title,
          description: item.description,
          apply_url: item.apply_url,
          department: item.department,
          location: item.location,
          created_on: item.created_on
        };
      });
      await (0, _jobsController.saveJobs)(filteredData);
      response.json(filteredData); // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error) {
      response.json({
        error: error.message
      });
    }
  });
};

exports.default = _default;