import {
  atualizarJogo,
  criarJogo,
  deletarJogo,
  listarJogos,
} from "./src/controller/controller.js";

export const handler = async (event) => {
  const method = event?.requestContext?.http?.method || event?.httpMethod;

  const path = event?.rawPath || event?.path || "/";

  const id = event?.pathParameters?.id;

  console.log("DEBUG:", { method, path, id });

  // GET /jogos
  if (method === "GET" && path === "/jogos") {
    return await listarJogos();
  }

  // POST /jogos
  if (method === "POST" && path === "/jogos") {
    const body = JSON.parse(event.body);
    return await criarJogo(body);
  }

  // DELETE /jogos/{id}
  if (method === "DELETE" && id) {
    return await deletarJogo(id);
  }

  // PUT /jogos/{id}
  if (method === "PUT" && id) {
    const body = JSON.parse(event.body);
    return await atualizarJogo(id, body);
  }

  return {
    statusCode: 404,
    body: JSON.stringify({
      message: "Rota não encontrada",
      debug: { method, path, id },
    }),
  };
};
