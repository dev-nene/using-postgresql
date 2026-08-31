const { Pool } = require("pg");
require("dotenv").config();

module.exports = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,

  //  connectionString: "postgresql://<role_name>:<role_password>@localhost:5432/top_users"
  //  connectionString: `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`
});

