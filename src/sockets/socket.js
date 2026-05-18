const socketHandler = (io) => {

  io.on("connection", (socket) => {

    console.log("User Connected:", socket.id);

    socket.on("join", (userId) => {

      socket.join(userId.toString());

      console.log(`User ${userId} joined room`);

    });

    socket.on("disconnect", () => {
      console.log("User Disconnected");
    });

  });

};
// https://amritb.github.io/socketio-client-tool/?utm_source=chatgpt.com
module.exports = socketHandler;