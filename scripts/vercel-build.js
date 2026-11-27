const { execSync } = require("child_process");

function run(cmd, env = process.env) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: "inherit", env });
}

run("npx --no-install prisma generate");

const dbPushUrl =
  process.env.DATABASE_URL_UNPOOLED ||
  process.env.POSTGRES_URL_NON_POOLING ||
  process.env.DATABASE_URL;

if (dbPushUrl) {
  run("npx --no-install prisma db push --skip-generate", {
    ...process.env,
    DATABASE_URL: dbPushUrl,
  });
  run("node prisma/seed.js --if-empty");
} else {
  console.warn("No DATABASE_URL found; skipping prisma db push and seed.");
}

run("npx --no-install next build");
