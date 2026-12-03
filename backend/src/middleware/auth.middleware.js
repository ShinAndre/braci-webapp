import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
   return res.status(401).json({ message: "Credentials not valid" });
  }
  try {
    const userToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {id : userToken.id };
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Credentials not valid" });
  }
};
