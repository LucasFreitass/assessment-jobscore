"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.buildApp = void 0;

var _express = _interopRequireDefault(require("express"));

var _applyMiddlewares = require("./applyMiddlewares");

var _applyRoutes = _interopRequireDefault(require("./applyRoutes"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

const buildApp = () => {
  const app = (0, _express.default)();
  (0, _applyMiddlewares.applyMiddlewares)(app);
  (0, _applyRoutes.default)(app);
  return app;
};

exports.buildApp = buildApp;