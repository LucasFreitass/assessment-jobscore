const express = require('express');
const jobscoreApi = require('./jobscoreApi');

const server = express();

server.use(express.json());

server.listen(3333);

server.get("/jobscore", async (request, response) => {
    try {
        const jobscoreApiResponse = await jobscoreApi.get("");
        const { data: { jobs }} = jobscoreApiResponse;
        const filteredData = jobs.map(({ title, description, apply_url, department, location, created_on }) => ({
            title, description, apply_url, department, location, created_on
        }))

        response.json(filteredData);
    } catch (error) {
        response.json({error: error.message});
    }
})