export const authorizeModification = (req, res, next) => {
  const { role, id } = req.user;
  const userId =  Number(id);
  const targetUserId = Number(req.params.userId);
  if (role === "parent") {
    next();
  } else if (role === "child" && targetUserId === userId) {
    next();
  } else {
    return res.status(403).json({ error: "Access denied" });
  }
};
