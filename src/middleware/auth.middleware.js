const foodPartnerModel = require("../models/foodpartner.model");
const jwt = require("jsonwebtoken");

async function authFoodPartnerMiddleware(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: "No User Found!!",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner=await foodPartnerModel.findById(decoded.id);
    console.log("response is Comming from Middleware",foodPartner);
    req.foodPartner = foodPartner
    next();
  } catch (error) {
    return res.status(401).json({ 
      message: "Invalid token",
    });
  }
}

module.exports = {authFoodPartnerMiddleware};
