const {
  signupService,
  loginService,
  getProfileService,
} = require("./auth.service");

const signup = async (req, res, next) => {
  try {
    const { fullname, email, password } = req.body;

    const user = await signupService({
      fullname,
      email,
      password,
    });
    return res.status(201).json({
      message: "signup successful",
      data: user,
    });
  } catch (error) {
    console.error(error);
    next();
  }
};


//Login 
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await loginService({
      email,
      password,
    });
    // 3. Fresh Session ID generate karein (Prevents Session Fixation)
    await new Promise((resolve, reject) => {
      req.session.regenerate((err) => {
        if (err) return reject(err);
        resolve();
      });
    });

    // 4. Authenticated user ko session se associate karein
    req.session.userId = user.id.toString(); // ya user.id

    // 5. Session ko explicitly MongoDB store mein save karein
    await new Promise((resolve, reject) => {
      req.session.save((err) => {
        if (err) return reject(err);
        resolve();
      });
    });
    return res.status(200).json({
      message: "login successful",
      data: user,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

//getProfile 
const getProfile = async (req, res, next) => {
  try {
    const userId = req.session.userId;

    const user = await getProfileService({
      userId,
    });
    return res.status(200).json({
      message: "User found",
      data: user,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

//logout 
const logout = async (req, res, next) => {
  try {
    if (req.session) {
      await new Promise((resolve, reject) => {
        req.session.destroy((err) => {
          if (err) return reject(err);
          resolve();
        });
      });
    }
    // 2. Client browser se 'authcore.sid' cookie clear karein (matching options ke saath)
    res.clearCookie("authcore.sid", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

module.exports = { signup, login, getProfile, logout };
