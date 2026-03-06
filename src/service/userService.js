import { v4 as uuid4 } from "uuid";
import { pool } from "../application/database.js";
import { ResponseError } from "../application/error.js";
import bcrypt from "bcrypt";

const register = async (request) => {
  const { name, username, email, password } = request;
  if (!name || !username || !password) {
    throw new ResponseError(400, "masukkan nama, username, dan password");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const { rows } = await pool.query(
    "insert into users (name, username, email, password) values ($1, $2, $3, $4) returning id, name, username, email",
    [name, username, email, hashedPassword]
  );
  return rows;
};

const login = async (request) => {
  const { username, password } = request;
  if (!username || !password) {
    throw new ResponseError(400, "masukkan nama, username, dan password");
  }
  const result = await pool.query(
    "select id, username, password from users where username = $1",
    [username]
  );
  const [userDB] = result.rows;
  if (result.rowCount == 0) {
    throw new ResponseError(401, "username salah");
  }
  const checkPassword = await bcrypt.compare(password, userDB.password);
  if (!checkPassword) {
    throw new ResponseError(401, "password salah");
  }
  const uuid = uuid4();
  const { rows } = await pool.query(
    "insert into sessions (user_id, session) values ($1, $2) returning user_id, session",
    [userDB.id, uuid]
  );
  return rows;
};

const getUser = async (userId) => {
  const { rows } = await pool.query(
    "select name, username, email from users where id = $1",
    [userId]
  );
  return rows;
};

const updateUser = async (userId, data) => {
  let updateRows = [];
  let values = [];
  let preparedNumber = 1;
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  for (const [key, value] of Object.entries(data)) {
    updateRows.push(`${key} = $${preparedNumber}`);
    values.push(value);
    preparedNumber++;
  }
  values.push(userId);
  const query = `update users set ${updateRows} where id = $${preparedNumber} returning id, name, username, email`;
  const { rows } = await pool.query(query, values);
  return rows;
};

const logoutUser = async (userId) => {
  await pool.query("delete from sessions where user_id = $1", [userId]);
};

export default { register, login, getUser, updateUser, logoutUser };
