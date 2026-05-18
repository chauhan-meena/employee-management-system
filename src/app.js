const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const errorMiddleware =
  require("./middleware/error.middleware");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(errorMiddleware);


app.use(
  "/api/auth",
  require("./modules/auth/auth.routes")
);
app.use(
  "/api/employees",
  require("./modules/employee/employee.routes")
);

app.use(
  "/api/hierarchy",
  require("./modules/hierarchy/hierarchy.routes")
);

app.use(
  "/api/projects",
  require("./modules/project/project.routes")
);

app.use(
  "/api/tasks",
  require("./modules/task/task.routes")
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "AMS Backend Running"
  });
});
module.exports = app;