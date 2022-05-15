"use strict";

var _database = require("./database");

var _buildapp = require("./main/buildapp");

const server = async () => {
  try {
    await (0, _database.connectToMongoDB)();
    const app = (0, _buildapp.buildApp)();
    app.listen(3333);
    console.log("App is running");
  } catch (error) {
    console.log(error);
  }
};

server();