import userService from "../service/userService.js";

const register = async (req, res, next) => {
  try {
    const [result] = await userService.register(req.body);
    res.status(201).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const login = async (req, res, next) => {
  try {
    const [result] = await userService.login(req.body);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const getUser = async (req, res, next) => {
  try {
    const [result] = await userService.getUser(req.userId);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const [result] = await userService.updateUser(req.userId, req.body);
    res.status(200).json({
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

const logoutUser = async (req, res, next) => {
  try {
    await userService.logoutUser(req.userId);
    res.status(200).json({
      data: {
        success: true,
      },
    });
  } catch (e) {
    next(e);
  }
};

export default { register, login, getUser, updateUser, logoutUser };
