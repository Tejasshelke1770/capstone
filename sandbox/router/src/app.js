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

// it take req and forward to target
app.use((req, res, next) => {
  const host = req.headers.host;
  const sandboxId = host.split(".")[0];

  return getProxy(sandboxId)(req, res, next);
});

export default app;
