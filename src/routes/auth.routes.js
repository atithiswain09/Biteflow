const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
} = require("../controller/auth.controller");

//Auth controler code!!
router.post("/user/register", registerUser);
router.post("/user/loginUser", loginUser);
router.get("/user/logoutUser", logoutUser);

// Foodpartner Controler code !!
router.post("/food-partner/register", registerFoodPartner);
router.post("/food-partner/login", loginFoodPartner);
router.get("/food-partner/logout", logoutFoodPartner);

module.exports = router;
