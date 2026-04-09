import userService from "../services/userServices.js";

export async function getAllUsersController(req, res) {
  const allUsers = await userService.getAllUsersService();
  console.log(allUsers);
  if (allUsers) {
    return res.status(200).json(allUsers);
  }
}

export default {
  getAllUsersController,
};
