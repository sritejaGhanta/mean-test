import jwt from "jsonwebtoken";

export function auth(req, _res, next) {
  const bearer = req.headers.authorization || "";
  const token = bearer.startsWith("Bearer ") ? bearer.slice(7) : null;
  if (!token) {
    req.token = null;
    return _res.status(401)
      .json({
        settings: {
          success: 0,
          message: "unauthorized request"
        },
        data: []
      })
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.token = decoded; // { id, username, role }
  } catch (error) {
    return _res.status(401)
      .json({
        settings: {
          success: 0,
          message: "unauthorized request"
        },
        data: []
      })
  }
  next();
}
