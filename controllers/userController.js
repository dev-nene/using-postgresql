const db = require("../db/queries");

async function getUsernames(req, res) {
  if (!req.query.search) {
    const usernames = await db.getAllUsernames();
    console.log("Usernames", usernames);
    res.render("index", { usernames });
    return;
  }

  const { search } = req.query;
  const usernames = await db.getSearchUsernames(search);
  console.log("Usernames", usernames);
  res.render("index", { usernames });
}

async function createUsernameGet(req, res) {
  res.render("new");
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

async function deleteUsernames(req, res) {
  await db.deleteUsernames();
  res.send("usernames deleted")
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  deleteUsernames,
};
