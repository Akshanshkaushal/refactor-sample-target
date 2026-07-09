import fs from "fs";

const USERS_FILE_PATH = "./data/users.json";
const USER_NOT_FOUND = "User not found";
const ADMIN_ROLE = "admin";
const ADMIN_STATUS = "ADMIN";
const ACTIVE_LOGIN_THRESHOLD = 10;
const ACTIVE_STATUS = "ACTIVE";
const NEW_STATUS = "NEW";

/**
 * Loads a user by ID and invokes a Node-style callback.
 * @param {string|number} id - User ID.
 * @param {function(Error|null, object=):void} callback - Callback with (err, user).
 * @returns {void}
 */
export function loadUser(id, callback) {
  if (typeof id !== "string" && typeof id !== "number") {
    throw new TypeError("id must be a string or number");
  }
  if (typeof callback !== "function") {
    throw new TypeError("callback must be a function");
  }

  async function readUser() {
    try {
      const text = await fs.promises.readFile(USERS_FILE_PATH, "utf8");
      const users = JSON.parse(text);
      const user = users.find((item) => item.id === id);

      if (!user) {
        callback(new Error(USER_NOT_FOUND));
        return;
      }

      callback(null, user);
    } catch (error) {
      callback(error);
    }
  }

  void readUser();
}

/**
 * Formats user status based on role and login count.
 * @param {object} user - User object.
 * @returns {string} User status.
 */
export function formatStatus(user) {
  if (!user || typeof user !== "object") {
    throw new TypeError("user must be an object");
  }
  if (typeof user.role !== "string") {
    throw new TypeError("user.role must be a string");
  }
  if (typeof user.loginCount !== "number") {
    throw new TypeError("user.loginCount must be a number");
  }

  if (user.role === ADMIN_ROLE) {
    return ADMIN_STATUS;
  }

  if (user.loginCount > ACTIVE_LOGIN_THRESHOLD) {
    return ACTIVE_STATUS;
  }

  return NEW_STATUS;
}
