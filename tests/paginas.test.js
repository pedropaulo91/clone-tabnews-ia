import { describe, expect, test } from "vitest";

const endereco = "http://localhost:3000";

describe("GET /", () => {
  test("retorna 200 e mostra a mensagem de construção", async () => {
    const resposta = await fetch(endereco);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em Construção");
  });
});

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${endereco}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
