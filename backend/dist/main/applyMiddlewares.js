"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.applyMiddlewares = void 0;

var _cors = _interopRequireDefault(require("cors"));

var _express = _interopRequireDefault(require("express"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

const applyMiddlewares = app => {
  app.use(_express.default.json());
  app.use((0, _cors.default)());
};

exports.applyMiddlewares = applyMiddlewares;