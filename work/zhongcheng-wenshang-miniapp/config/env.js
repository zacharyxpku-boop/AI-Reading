const environments = {
  development: {
    apiBaseUrl: "http://127.0.0.1:8787",
    mode: "development",
    warning: "Development API only. Do not use for real user pilot.",
  },
  production: {
    apiBaseUrl: "",
    mode: "production",
    warning: "Production API URL must be set only after backend, domain, HTTPS, privacy, and compliance are ready.",
  },
};

function getEnvironment() {
  return environments.development;
}

module.exports = { getEnvironment };
