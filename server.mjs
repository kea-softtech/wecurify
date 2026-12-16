import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import next from "next";
import swaggerUi from "swagger-ui-express";

const openApiDocument = JSON.parse(
  readFileSync(
    fileURLToPath(new URL("./public/openapi.json", import.meta.url)),
    "utf8",
  ),
);

const dev = process.argv.includes("--dev");
const hostname = process.env.HOSTNAME || "localhost";
const port = Number.parseInt(process.env.PORT || "3000", 10);
const nextApp = next({ dev, hostname, port, turbopack: dev });
const nextHandler = nextApp.getRequestHandler();
const swaggerOptions = {
  swaggerOptions: {
    url: "/openapi.json",
    validatorUrl: null,
  },
};

nextApp
  .prepare()
  .then(() => {
    const server = express();

    server.get("/openapi.json", (req, res) => {
      const apiServerUrl =
        process.env.OPENAPI_SERVER_URL ||
        `${dev ? "http" : "https"}://${req.get("host")}/api`;

      res.json({
        ...openApiDocument,
        servers: [{ url: apiServerUrl }],
      });
    });
    server.use(
      "/api-docs",
      swaggerUi.serveFiles(null, swaggerOptions),
      swaggerUi.setup(null, swaggerOptions),
    );
    server.use((req, _res, next) => {
      if (req.hostname === "mcp.wecurify.com" && req.path === "/") {
        req.url = `/mcp${req.url.slice(1)}`;
      }
      next();
    });
    server.use((req, res) => {
      nextHandler(req, res).catch((error) => {
        console.error("Next.js request failed:", error);
        if (!res.headersSent) {
          res.statusCode = 500;
        }
        res.end("Internal Server Error");
      });
    });

    server.listen(port, hostname, () => {
      console.log(`----- Server listening at http://${hostname}:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start the application server:", error);
    process.exitCode = 1;
  });
