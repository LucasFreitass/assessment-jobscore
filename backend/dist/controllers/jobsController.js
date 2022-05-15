"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.saveJobs = void 0;

var _jobs = _interopRequireDefault(require("../models/jobs"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

const saveJobs = async jobsData => {
  const promises = jobsData.map(item => {
    const newJob = new _jobs.default(item);
    return newJob.save();
  });
  await Promise.all(promises);
};

exports.saveJobs = saveJobs;