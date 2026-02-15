require("dotenv").config();
const cors = require("cors");

const express = require("express");
const app = express();

const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET,POST,PATCH,PUT,DELETE,HEAD",
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json());

const authRoute = require("./router/auth-router");
app.use("/api/auth", authRoute);

const contactRoute = require("./router/contact-router");
app.use("/api/form", contactRoute);

const categoryRoute = require("./router/category-router");
app.use("/api/category", categoryRoute);

const menuRoute = require("./router/menu-router");
app.use("/api/menu", menuRoute);

const adminRoute = require("./router/admin-router");
app.use("/api/admin", adminRoute);

const connectDB = require("../server/utils/db");
const errorMiddleware = require("./middlewares/error-middleware");

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}`);
  });
});
