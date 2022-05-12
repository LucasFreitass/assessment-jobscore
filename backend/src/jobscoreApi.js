const axios = require("axios");

const jobscoreApi = axios.create({
    baseURL: 'https://careers-demo.jobscore.com/careers/reveltn/feed.json/'    
})

module.exports = jobscoreApi;