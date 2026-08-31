const pool = require("./pool");

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

async function getSearchUsernames(search) {
  const { rows } = await pool.query(
    `SELECT * FROM usernames WHERE username ILIKE $1`,
    [`%${search}%`],
  );

  return rows;
}

async function deleteUsernames() {
  await pool.query("TRUNCATE TABLE users");
}

module.exports = {
  getAllUsernames,
  insertUsername,
  getSearchUsernames,
  deleteUsernames,
};
