const users = [
  {
    username: "alice",
    password: "alice123"
  },
  {
    username: "bob",
    password: "bob123"
  }
];

function findUser(username) {
  return users.find((u) => u.username === username);
}

module.exports = {
  users,
  findUser
};


