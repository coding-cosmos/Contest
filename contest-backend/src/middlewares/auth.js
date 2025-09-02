import { configDotenv } from "dotenv";
import { auth, requiredScopes } from "express-oauth2-jwt-bearer";

configDotenv();

const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: process.env.AUTH0_DOMAIN,
});

const checkScopes =  requiredScopes("read:messages");

export { checkJwt, checkScopes };
