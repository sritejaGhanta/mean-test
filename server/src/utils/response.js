export function ok(res, data = [], message = "ok", pagination = {}) {
  const settings = { success: 1, message, ...pagination };
  return res.json({ settings, data });
}

export function fail(res, message = "error", code = 400) {
  return res.status(code)
    .json({
      settings: {
        success: 0,
        message
      },
      data: []
    });
}
