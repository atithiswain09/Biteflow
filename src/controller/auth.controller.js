const userModel = require("../models/user.model");
const foodpartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { fullName, email, password } = req.body;

  try {
    const isUserAlreadyExists = await userModel.findOne({
      email,
    });

    if (isUserAlreadyExists) {
      return res.status(400).json({
        message: "User iS Already Exists!!",
      });
    }
    const hashedPassword = await bcrypt.hash(String(password), 10);
    console.log(hashedPassword);
    //the password Hasing is Complited
    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
    });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User Register Succesfully!!",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (e) {
    res.status(500).json({
      message: "Error Register user",
      error: e.message,
    });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({
      email,
    });
    if (!user) {
      return res.status(404).json({
        message: "User not found. Create account first!",
      });
    }
    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log(isPasswordValid);
    if (!isPasswordValid) {
      return res.status(400).json({
        message: "Invalid Email or Passsword!!",
      });
    }
    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({
      message: "Login Fail!!",
    });
  }
}
const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true, // use true in production (https)
    sameSite: "strict",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

async function registerFoodPartner(req, res) {
  const { name, email, password } = req.body;
  console.log({ name, email, password });
  try {
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }
    const isAccountAlreadyExist = await foodpartnerModel.findOne({ email });
    console.log(isAccountAlreadyExist);
    if (isAccountAlreadyExist) {
      return res.status(400).json({
        message: "Food Partner account already Exists!!",
      });
    }
    const hashedPassword = await bcrypt.hash(String(password), 10);
    const foodpartner = await foodpartnerModel.create({
      name,
      email,
      password: hashedPassword,
    });
    //  Now need create JWT Signtoken ...which is help use to Login to the DB ]
    const token = jwt.sign(
      {
        id: foodpartner._id,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
      message: "Food partner created Succesfully!!",
      foodpartner: {
        _id: foodpartner._id,
        email: foodpartner.email,
        name: foodpartner.name,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Register food partner",
      error: error.message,
    });
  }
}

async function registerFoodPartner(req, res) {
  try {
    const { name, email, password, phone, address, contactName } = req.body;

    const isAccountAlreadyExists = await foodpartnerModel.findOne({ email });

    if (isAccountAlreadyExists) {
      return res.status(400).json({
        message: "Food partner account already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodpartner = await foodpartnerModel.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      contactName,
    });

    const token = jwt.sign(
      { id: foodpartner._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "Food partner registered successfully",
      foodpartner: {
        _id: foodpartner._id,
        email: foodpartner.email,
        name: foodpartner.name,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Register food partner",
      error: error.message,
    });
  }
}

async function loginFoodPartner(req, res) {
  const { email, password } = req.body;

  const foodpartner = await foodpartnerModel.findOne({ email });

  if (!foodpartner) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, foodpartner.password);

  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    { id: foodpartner._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message: "Food partner logged in successfully",
    foodpartner: {
      _id: foodpartner._id,
      email: foodpartner.email,
      name: foodpartner.name,
    },
  });
}

function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Food partner logged out successfully"
    });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
