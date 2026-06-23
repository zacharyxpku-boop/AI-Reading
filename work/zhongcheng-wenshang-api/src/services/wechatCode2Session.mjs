const WECHAT_CODE2SESSION_URL = "https://api.weixin.qq.com/sns/jscode2session";

export function createWechatCode2SessionClient({ appId, appSecret, fetchImpl = fetch } = {}) {
  if (!appId || !appSecret) {
    throw new Error("WECHAT_APP_ID and WECHAT_APP_SECRET are required for WeChat login.");
  }

  return {
    async exchange(code) {
      if (!code) {
        const error = new Error("Missing WeChat login code");
        error.statusCode = 400;
        throw error;
      }

      const url = new URL(WECHAT_CODE2SESSION_URL);
      url.searchParams.set("appid", appId);
      url.searchParams.set("secret", appSecret);
      url.searchParams.set("js_code", code);
      url.searchParams.set("grant_type", "authorization_code");

      const response = await fetchImpl(url);
      const payload = await response.json();
      if (!response.ok || payload.errcode) {
        const error = new Error(`WeChat code2Session failed: ${payload.errmsg ?? response.status}`);
        error.statusCode = 502;
        throw error;
      }

      return {
        openid: payload.openid,
        unionid: payload.unionid ?? "",
        sessionKey: payload.session_key,
      };
    },
  };
}
