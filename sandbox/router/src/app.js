import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import morgan from "morgan";

const app = express();
app.use(morgan("dev"));

app.get("/api/status/healthz", (req, res) => {
  // Health check endpoint for checking if the application is running or not
  res.status(200).json({ status: "ok" });
});

app.get("/api/status/readyz", (req, res) => {
  // Health check endpoint for checking if the application is in working state or not
  res.status(200).json({ status: "ok" });
});

const proxies = {};
const agentProxies = {};

//send req to service which will forward req to pod which has port 80
const getProxy = (sandboxId) => {
  const target = `http://sandbox-service-${sandboxId}`;

  if (!proxies[sandboxId]) {
    proxies[sandboxId] = createProxyMiddleware({
      target: target,
      changeOrigin: true,
      ws: true,
    });
  }
  return proxies[sandboxId];
};

//send req to service which will forward req to pod which has port 3000
const getAgentProxy = (sandboxId) => {
  const target = `http://sandbox-service-${sandboxId}:3000`;

  if (!agentProxies[sandboxId]) {
    agentProxies[sandboxId] = createProxyMiddleware({
      target: target,
      changeOrigin: true,
      ws: true,
    });
  }
  return agentProxies[sandboxId];
};

// it take req and forward to target
app.use((req, res, next) => {
  const host = req.headers.host;
  const sandboxId = host.split(".")[0];

  if (host.split(".")[1] === "agent") {
    return getAgentProxy(sandboxId)(req, res, next);
  } else if (host.split(".")[1] === "preview") {
    return getProxy(sandboxId)(req, res, next);
  }
});

export default app;
