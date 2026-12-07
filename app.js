const express = require("express");
const app = express();
const tasks = require("./routes/tasks");
const NotFound = require("./middleware/notFound");
const errorHandlerMiddleware = require("./middleware/errorHandler");
const connectDB = require("./db/connect");
require("dotenv").config();
const port = process.env.PORT || 3000;
//middleware
app.use(express.static("./public"));
app.use(express.json());
//routes
app.use("/api/v1/tasks", tasks);
app.use(NotFound);
app.use(errorHandlerMiddleware);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(port, () => {
      console.log(`Server is listening on port ${port}.......`);
    });
  } catch (error) {
    console.log(error);
  }
};
start();
