import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { scryptSync, randomBytes } from "node:crypto";
import pg from "pg";

const { Pool } = pg;
const rl = createInterface({ input: stdin, output: stdout });

try {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL est obligatoire.");

  const email = (process.env.ADMIN_EMAIL || await rl.question("E-mail administrateur : ")).trim().toLowerCase();
  const fullName = (process.env.ADMIN_FULL_NAME || await rl.question("Nom complet : ")).trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Adresse e-mail invalide.");
  if (!fullName) throw new Error("Le nom complet est obligatoire.");
  if (!password || password.length < 16) throw new Error("Définissez ADMIN_PASSWORD avec au moins 16 caractères. Le script ne demande jamais le mot de passe en clair.");

  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  const passwordHash = `scrypt$${salt}$${derived}`;

  const pool = new Pool({
    connectionString,
    ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: true } : false,
  });

  const result = await pool.query(
    `INSERT INTO admin_users (email, full_name, password_hash, role)
     VALUES ($1, $2, $3, 'super_admin')
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email`,
    [email, fullName, passwordHash],
  );

  if (result.rowCount === 0) {
    throw new Error("Cet e-mail existe déjà. Aucun mot de passe n'a été modifié.");
  }

  console.log(`Compte administrateur créé : ${result.rows[0].email}`);
  await pool.end();
} catch (error) {
  console.error(error instanceof Error ? error.message : "Erreur inconnue.");
  process.exitCode = 1;
} finally {
  rl.close();
}
