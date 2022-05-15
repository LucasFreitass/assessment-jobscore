"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.connectToMongoDB = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

require("dotenv/config");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

const mongoURI = process.env.MONGO_URI;

const connectToMongoDB = async () => {
  if (!mongoURI) {
    throw new Error();
  }

  try {
    await _mongoose.default.connect(mongoURI);
    console.log("Conected to MongoDB");
  } catch (error) {
    console.log(error);
  }
};

exports.connectToMongoDB = connectToMongoDB;