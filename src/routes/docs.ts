import { Router, Request, Response } from 'express';
export const docsRouter = Router();
docsRouter.get('/', (_req: Request, res: Response) => {
  res.json({ success: true, data: { openapi: "3.0.0", info: { title: "API Forge", version: "1.0.0" }, paths: {
    "/api/health": { get: { summary: "Health check", responses: { "200": { description: "OK" } } } },
    "/api/auth/register": { post: { summary: "Register user", requestBody: { content: { "application/json": { schema: { type: "object", properties: { email: { type: "string" }, password: { type: "string" }, name: { type: "string" } } } } } }, responses: { "201": { description: "Created" } } } },
    "/api/auth/login": { post: { summary: "Login", responses: { "200": { description: "OK" } } } },
  } } });
});
