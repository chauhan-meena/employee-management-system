require("dotenv").config();

const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const sequelize = require("./config/db");

const socketHandler = require("./sockets/socket");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

global.io = io;

socketHandler(io);

sequelize.authenticate()
  .then(async () => {
    console.log("Database Connected");
    // await sequelize.sync({
    //   alter: true
    // });
    //npm run migrate to run migrations
    // npm run migrate:undo to undo the last migration
    //npm run migrate:undo:all to undo all migrations
    server.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });

  })
  .catch((err) => {
    console.log(err.message);
  });