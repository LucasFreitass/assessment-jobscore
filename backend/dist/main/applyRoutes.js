"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _express = require("express");

var _routes = _interopRequireDefault(require("../routes"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var _default = app => {
  const router = (0, _express.Router)();
  app.use("/", router);
  Object.values(_routes.default).forEach(route => {
    route(router);
  });
};

exports.default = _default;