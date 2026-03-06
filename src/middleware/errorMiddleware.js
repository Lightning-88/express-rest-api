import { ResponseError } from "../application/error.js";

export const errorMiddleware = (err, req, res, next) => {
  if (!err) {
    next();
    return;
  }
  if (err instanceof ResponseError) {
    console.error("errors client:", err.message);
    res.status(err.status).json({
      errors: err.message,
    });
  } else {
    console.error("errors server:", err.message);
    res.status(500).json({
      errors: err.message,
    });
  }
};
