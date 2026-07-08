import fs from "fs";

const USERS_FILE_PATH = "./data/users.json";
const USER_NOT_FOUND_ERROR = new Error("User not found");
const ROLE_ADMIN = "admin";
const STATUS_ADMIN = "ADMIN";
const STATUS_ACTIVE = "ACTIVE";
const STATUS_NEW = "NEW";
const LOGIN_COUNT_THRESHOLD = 10;

/**
 * Loads a user by ID from the JSON data file.
 *
 * @param {string|number} id - The identifier of the user to load.
 * @param {function(Error|null, Object=):void} callback - Node‑style callback invoked with an error or the user object.
 * @throws {TypeError} If `id` is missing or `callback` is not a function.
 * @returns {void|Promise<Object>} Returns a Promise when no callback is supplied.
 */
export function loadUser(id, callback) {
  // Input validation
  if (id === undefined || id === null) {
    const err = new TypeError("Parameter 'id' is required");
    if (typeof callback === "function") {
      // Preserve async callback semantics
      return process.nextTick(() => callback(err));
    }
    throw err;
  }

  // Preserve original callback‑only API but also support Promise usage
  const asyncLoad = async () => {
    try {
      const text = await fs.promises.readFile(USERS_FILE_PATH, "utf8");
      const users = JSON.parse(text);
      const user = users.find((item) => item.id === id);

      if (!user) {
        if (typeof callback === "function") {
          return callback(USER_NOT_FOUND_ERROR);
        }
        throw USER_NOT_FOUND_ERROR;
      }

      if (typeof callback === "function") {
        return callback(null, user);
      }
      return user;
    } catch (err) {
      if (typeof callback === "function") {
        return callback(err);
      }
      throw err;
    }
  };

  // Execute the async logic; if no callback, return the Promise
  if (typeof callback === "function") {
    asyncLoad();
    return;
  }
  return asyncLoad();
}

/**
 * Formats a user's status string based on role and activity.
 *
 * @param {Object} user - The user object.
 * @param {string} user.role - The role of the user.
 * @param {number} user.loginCount - Number of times the user has logged in.
 * @returns {string} One of "ADMIN", "ACTIVE", or "NEW".
 * @throws {TypeError} If `user` is missing or does not have the required properties.
 */
export function formatStatus(user) {
  // Input validation
  if (!user || typeof user !== "object") {
    throw new TypeError("Parameter 'user' must be a non‑null object");
  }
  if (typeof user.role !== "string") {
    throw new TypeError("User object must have a string 'role' property");
  }
  if (typeof user.loginCount !== "number") {
    throw new TypeError("User object must have a numeric 'loginCount' property");
  }

  if (user.role === ROLE_ADMIN) {
    return STATUS_ADMIN;
  }

  if (user.loginCount > LOGIN_COUNT_THRESHOLD) {
    return STATUS_ACTIVE;
  }

  return STATUS_NEW;
}
