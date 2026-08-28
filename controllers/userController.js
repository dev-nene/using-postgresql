exports.getUsers = (req, res) => {
  console.log("/ get users");
  res.send("get Users");
};

exports.getNew = (req, res) => {
  console.log("/new get");
  res.render("new");
};

exports.postNew = (req, res) => {
  console.log("/new post");
  res.redirect("/");
};
