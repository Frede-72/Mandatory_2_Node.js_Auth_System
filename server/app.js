import "dotenv/config";

import express from "express";

const app = express();

app.use(express.json());

import cors from 'cors';
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

import session from "express-session";

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}))

import usersRouter from "./routers/usersRouter.js";

app.use(usersRouter);

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log("Server is running on port:", PORT);
});