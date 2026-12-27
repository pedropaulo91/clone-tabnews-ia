import { spawn } from "node:child_process";

const endereco = "http://localhost:3000";

export default async function iniciarServidor() {
  process.loadEnvFile(".env.development");

  const servidor = spawn("node_modules/.bin/next", ["start", "-p", "3000"], {
    stdio: "inherit",
  });

  await aguardarServidor();

  return () => servidor.kill();
}

async function aguardarServidor() {
  for (let tentativa = 0; tentativa < 50; tentativa++) {
    try {
      await fetch(endereco);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 200));
    }
  }
  throw new Error(`O servidor não respondeu em ${endereco}`);
}
