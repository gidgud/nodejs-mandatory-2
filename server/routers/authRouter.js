import { Router } from "express";
import db from "../database/connection.js";
import bcrypt from "bcrypt";

const router = Router();

router.post("/api/auth/signup", async (req, res) => {
  const { username, email, password } = req.body ?? {};

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !username ||
    !email ||
    !password
  ) {
    return res
      .status(400)
      .send({
        errorMessage: "Username, email, and password must be non-empty strings",
      });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const result = db
      .prepare(
        "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
      )
      .run(username, email, passwordHash);

    res.status(201).send({ data: { id: result.lastInsertRowid, username } });
  } catch (error) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return res
        .status(409)
        .send({ errorMessage: "Username or Email already exists" });
    }
    console.error(error);
    res.status(500).send({ errorMessage: "Something went wrong" });
  }
});

export default router;
