"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.jobscoreApi = void 0;

var _axios = _interopRequireDefault(require("axios"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

const jobscoreApi = _axios.default.create({
  baseURL: "https://careers-demo.jobscore.com/careers/reveltn/feed.json/"
});

exports.jobscoreApi = jobscoreApi;