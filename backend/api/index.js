// Vercel serverless entry point
// This file is thin - it simply imports and exports the Express app from server.js
// All middleware, routes, and configuration are defined in server.js
//
// Note: dotenv is already loaded in server.js before any other imports
// In development: loads from config/config.env
// In production (Vercel): uses environment variables from Vercel settings

import app from "../server.js";

export default app;
