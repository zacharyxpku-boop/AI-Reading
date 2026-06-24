import { createServer } from "./http/app.mjs";
import { readRuntimeConfig } from "./config/runtimeConfig.mjs";
import { createRepositoryRuntime } from "./data/repositoryFactory.mjs";
import { createTokenService } from "./services/tokenService.mjs";
import { createWechatCode2SessionClient } from "./services/wechatCode2Session.mjs";

const config = readRuntimeConfig();
const runtime = await createRepositoryRuntime(config);
const tokenService = config.jwtSecret ? createTokenService({ secret: config.jwtSecret }) : undefined;
const code2SessionClient =
  config.wechatAppId && config.wechatAppSecret
    ? createWechatCode2SessionClient({ appId: config.wechatAppId, appSecret: config.wechatAppSecret })
    : undefined;
const server = createServer({
  repositories: runtime.repositories,
  repositoryMode: runtime.mode,
  nodeEnv: config.nodeEnv,
  tokenService,
  code2SessionClient,
  corsOrigin: config.corsOrigin,
  devLoginEnabled: config.devLoginEnabled,
  rateLimitWindowMs: config.rateLimitWindowMs,
  rateLimitMax: config.rateLimitMax,
  authRateLimitMax: config.authRateLimitMax,
});

server.listen(config.port, config.host, () => {
  console.log(`Zhongcheng Wenshang API scaffold listening on http://${config.host}:${config.port}`);
  console.log(`Repository mode: ${runtime.mode}`);
  if (runtime.warning) console.warn(runtime.warning);
});

async function shutdown() {
  await runtime.close();
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
