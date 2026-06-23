const DEFAULT_TIMEOUT = 8000;

function getAppConfig() {
  const app = getApp();
  return app.globalData || {};
}

function request({ url, method = "GET", data = {}, auth = true }) {
  const { apiBaseUrl, authToken } = getAppConfig();

  if (!apiBaseUrl) {
    return Promise.reject(new Error("API base URL is not configured. Replace mock mode before real pilot."));
  }

  const headers = {
    "content-type": "application/json",
  };

  if (auth && authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${apiBaseUrl}${url}`,
      method,
      data,
      timeout: DEFAULT_TIMEOUT,
      header: headers,
      success: (response) => {
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve(response.data);
          return;
        }
        reject(new Error(`API ${method} ${url} failed with ${response.statusCode}`));
      },
      fail: reject,
    });
  });
}

module.exports = { request };
