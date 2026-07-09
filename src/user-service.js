import fs from "fs";

// Constants
const USERS_FILE_PATH = "./data/users.json";
const USER_NOT_FOUND_ERROR = "User not found";
const ADMIN_ROLE = "admin";
const ACTIVE_LOGIN_THRESHOLD = 10;
const STATUS_ADMIN = "ADMIN";
const STATUS_ACTIVE = "ACTIVE";
const STATUS_NEW = "NEW";

/**
 * Loads a user by ID and passes the result to a callback.
 *
 * @param {string|number} id - The unique identifier of the user.
 * @param {function(Error|null, object=)} callback - Callback invoked with (err, user).
 */
export function loadUser(id, callback) {
  // Input validation
  if (typeof id !== 'string' && typeof id !== 'number') {
    throw new TypeError('id must be a string or number');
  }
  if (typeof callback !== 'function') {
    throw new TypeError('callback must be a function');
  }

  // Internally use async/await while preserving callback signature
  (async () => {
    try {
      const text = await fs.promises.readFile(USERS_FILE_PATH, "utf8");
      const users = JSON.parse(text);
      const user = users.find((u) => u.id === id);

      if (!user) {
        callback(new Error(USER_NOT_FOUND_ERROR));
        return;
      }

      callback(null, user);
    } catch (err) {
      callback(err);
    }
  })();
}

/**
 * Formats a status string based on user attributes.
 *
 * @param {object} user - The user object.
 * @returns {string} The formatted status.
 */
export function formatStatus(user) {
  // Input validation
  if (typeof user !== 'object' || user === null) {
    throw new TypeError('user must be an object');
  }
  if (typeof user.role !== 'string') {
    throw new TypeError('user.role must be a string');
  }
  if (typeof user.loginCount !== 'number') {
    throw new TypeError('user.loginCount must be a number');
  }

  if (user.role === ADMIN_ROLE) {
    return STATUS_ADMIN;
  }

  if (user.loginCount > ACTIVE_LOGIN_THRESHOLD) {
    return STATUS_ACTIVE;
  }

  return STATUS_NEW;
}
