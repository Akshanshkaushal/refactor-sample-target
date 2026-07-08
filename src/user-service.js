import { promises as fsPromises } from "fs";

const USERS_FILE_PATH = "./data/users.json";
const ERROR_USER_NOT_FOUND = "User not found";
const ROLE_ADMIN = "admin";
const STATUS_ADMIN = "ADMIN";
const STATUS_ACTIVE = "ACTIVE";
const STATUS_NEW = "NEW";
const ACTIVE_LOGIN_COUNT_THRESHOLD = 10;

/**
 * Loads a user by id from the users JSON file.
 *
 * @param {string|number} id - Identifier of the user to load.
 * @param {(err: Error|null, user?: object) => void} [callback] - Optional Node‑style callback.
 * @returns {Promise<object>} Resolves with the user object when no callback is supplied.
 * @throws {TypeError} If `id` is undefined or null.
 */
export async function loadUser(id, callback) {
  if (id === undefined || id === null) {
    const typeError = new TypeError("id must be provided");
    if (typeof callback === "function") {
      callback(typeError);
      return;
    }
    throw typeError;
  }

  try {
    const text = await fsPromises.readFile(USERS_FILE_PATH, "utf8");
    const users = JSON.parse(text);
    const user = users.find(item => item.id === id);

    if (!user) {
      const notFoundError = new Error(ERROR_USER_NOT_FOUND);
      if (typeof callback === "function") {
        callback(notFoundError);
        return;
      }
      throw notFoundError;
    }

    if (typeof callback === "function") {
      callback(null, user);
      return;
    }
    return user;
  } catch (err) {
    if (typeof callback === "function") {
      callback(err);
      return;
    }
    throw err;
  }
}

/**
 * Returns a status string based on the user's role and activity.
 *
 * @param {{role: string, loginCount: number}} user - User object.
 * @returns {string} One of "ADMIN", "ACTIVE", or "NEW".
 * @throws {TypeError} If `user` is missing required properties.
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

  if (user.role === ROLE_ADMIN) {
    return STATUS_ADMIN;
  }

  if (user.loginCount > ACTIVE_LOGIN_COUNT_THRESHOLD) {
    return STATUS_ACTIVE;
  }

  return STATUS_NEW;
}
