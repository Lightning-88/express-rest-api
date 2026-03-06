import { pool } from "../application/database.js";
import { ResponseError } from "../application/error.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      throw new ResponseError(401, "key empty");
    }
    const { rows, rowCount } = await pool.query(
      "select user_id from sessions where session = $1",
      [authorization]
    );
    if (!rowCount) {
      throw new ResponseError(401, "unauthorized");
    }
    req.userId = rows[0].user_id;
    next();
  } catch (e) {
    next(e);
  }
};
