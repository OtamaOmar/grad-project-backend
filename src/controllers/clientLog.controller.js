import { z } from "zod";
import { readSession, SESSION_COOKIE } from "../services/session.service.js";
import { logger } from "../utils/logger.js";

const browserLog = logger.child({ component: "browser" });

const entrySchema = z
  .object({
    level: z.enum(["error", "warn"]),
    kind: z.enum(["crash", "api", "unhandled", "rejection"]),
    message: z.string().max(500),
    path: z.string().max(200),
    at: z.string().datetime(),
    requestId: z.string().max(64).optional(),
    status: z.number().int().min(0).max(599).optional(),
    stack: z.string().max(4000).optional(),
  })
  .strict();

export const clientLogsSchema = z
  .object({ entries: z.array(entrySchema).min(1).max(20) })
  .strict();

// Writes the browser's error reports into the API log. Works signed in or not (the
// login page can fail too); the user id comes from the session cookie, never the body.
// Nothing is stored in the database.
export function postClientLogs(req, res) {
  const userId = readSession(req.cookies?.[SESSION_COOKIE])?.userId ?? null;
  for (const entry of req.body.entries) {
    const { level, message, ...rest } = entry;
    browserLog[level]({ ...rest, userId, apiRequestId: req.id }, message);
  }
  res.status(204).end();
}
