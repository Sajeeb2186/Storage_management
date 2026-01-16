/**
 * Format success response
 */
const successResponse = (res, statusCode, data, message = 'Success') => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Format error response
 */
const errorResponse = (res, statusCode, message = 'Error occurred') => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

/**
 * Format paginated response
 */
const paginatedResponse = (res, data, page, limit, total) => {
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  });
};

module.exports = {
  successResponse,
  errorResponse,
  paginatedResponse,
};
