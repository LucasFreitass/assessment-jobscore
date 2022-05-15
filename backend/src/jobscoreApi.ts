import axios from "axios";

export const jobscoreApi = axios.create({
  baseURL: "https://careers-demo.jobscore.com/careers/reveltn/feed.json/",
});
