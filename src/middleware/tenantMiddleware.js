const tenantMiddleware = (
  req,
  res,
  next
) => {
  req.restaurantId =
    req.user.restaurantId;

  next();
};

export default tenantMiddleware;