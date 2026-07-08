import { promises as fs } from "fs";

const USERS_FILE_PATH = "./data/users.json";

const ROLE_ADMIN = "admin";

const STATUS_ADMIN = "ADMIN";
const STATUS_ACTIVE = "ACTIVE";
const STATUS_NEW = "NEW";

const LOGIN_COUNT_ACTIVE_THRESHOLD = 10;

const ERR_USER_NOT_FOUND = "User not found";

/**
 * Loads a user by ID from the users JSON file.
 *
 * Supports both callback and Promise styles.
 *
 * @param {string|number} id - The identifier of the user to load.
 * @param {function(Error, Object=):void} [callback] - Optional Node‑style callback.
 * @returns {Promise<Object>|void} Returns a promise when no callback is supplied.
 * @throws {TypeError} If `id` is not a string or number and no callback is provided.
 */
export function loadUser(id, callback) {
  // Input validation
  if (typeof id !== "string" && typeof id !== "number") {
    const err = new TypeError("Invalid id");
    if (typeof callback === "function") {
      // Ensure async callback invocation for consistency
      process.nextTick(() => callback(err));
      return;
    }
    throw err;
  }

  const operation = (async () => {
    const text = await fs.readFile(USERS_FILE_PATH, "utf8");
    const users = JSON.parse(text);
    const user = users.find(item => item.id === id);
    if (!user) {
      throw new Error(ERR_USER_NOT_FOUND);
    }
    return user;
  })();

  if (typeof callback === "function") {
    operation
      .then(user => callback(null, user))
      .catch(err => callback(err));
    return;
  }

  return operation;
}

/**
 * Returns a status string based on the user's role and activity.
 *
 * @param {Object} user - The user object.
 * @param {string} user.role - The role of the user.
 * @param {number} [user.loginCount] - Number of times the user has logged in.
 * @returns {string} One of "ADMIN", "ACTIVE", or "NEW".
 * @throws {TypeError} If `user` is not a valid object.
 */
export function formatStatus(user) {
  // Input validation
  if (!user || typeof user !== "object") {
    throw new TypeError("Invalid user object");
  }

  if (user.role === ROLE_ADMIN) {
    return STATUS_ADMIN;
  }

  if (typeof user.loginCount === "number" && user.loginCount > LOGIN_COUNT_ACTIVE_THRESHOLD) {
    return STATUS_ACTIVE;
  }

  return STATUS_NEW;
}
