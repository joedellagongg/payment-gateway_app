import { db } from "../database/pgdb-config.js";

export const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  //   console.log("Auth Header:", authHeader);
  console.log("Auth Header:", req.headers.authorization);
  if (!authHeader) {
    return res.status(401).json({ error: "Missing Authorization header" });
  }

  const token = authHeader.split(" ")[1];

  db.query(
    "SELECT * FROM api_keys WHERE secret_key = ?",
    [token],
    (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
  
        if (results.length === 0) {
            return res.status(401).json({ error: "Invalid API Key" });
        }
        
        console.log("Authenticated Merchant:", results[0].name);
      req.merchant = results[0];
      next();
    },
  );
};
