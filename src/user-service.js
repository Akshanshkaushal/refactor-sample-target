import fs from "fs";

export function loadUser(id, callback) {
  fs.readFile("./data/users.json", "utf8", function (err, text) {
    if (err) {
      callback(err);
      return;
    }

    const users = JSON.parse(text);
    const user = users.find(function (item) {
      return item.id === id;
    });

    if (!user) {
      callback(new Error("User not found"));
      return;
    }

    callback(null, user);
  });
}

export function formatStatus(user) {
  if (user.role === "admin") {
    return "ADMIN";
  }

  if (user.loginCount > 10) {
    return "ACTIVE";
  }

  return "NEW";
}
