const { getEnvironment } = require("./config/env");

App({
  globalData: {
    ...getEnvironment(),
    // TODO(auth): Replace dev token with WeChat code2Session token before real pilot.
    authToken: "",
  },
});
