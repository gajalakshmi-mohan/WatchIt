import express from "express";
import registerRouter from "./user_register.js";
import loginRouter from "./user_login.js";
import cors from "cors";

const app = express();
const port = 5000;

app.use(cors());

app.use(express.json());
app.use("/register", registerRouter);
app.use("/login", loginRouter);

app.listen(port, () => {
  console.log(`server running on ${port}`);
});
