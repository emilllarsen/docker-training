import { User } from "../models/userShema.js";

// Get all users in db!
export async function getAllUsersService() {
  return await User.find();
}

export default {
  getAllUsersService,
};
