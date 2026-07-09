import fs from "fs/promises";

const USER_NOT_FOUND = "User not found";

/**
 * Loads a user by ID.
 * @param {string} id - User ID.
 * @returns {Promise<object>} User object.
 */
export async function loadUser(id) {
  try {
    const text = await fs.readFile("./data/users.json", "utf8");
    const users = JSON.parse(text);
    const user = users.find((item) => item.id === id);
    if (!user) {
      throw new Error(USER_NOT_FOUND);
    }
    return user;
  } catch (error) {
    throw error;
  }
}

/**
 * Formats user status based on role and login count.
 * @param {object} user - User object.
 * @returns {string} User status.
 */
export function formatStatus(user) {
  if (user.role === "admin") {
    return "ADMIN";
  }

  if (user.loginCount > 10) {
    return "ACTIVE";
  }

  return "NEW";
}
