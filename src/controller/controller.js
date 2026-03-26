import {
  addJogo,
  getJogos,
  removeJogo,
  updateJogo,
} from "../service/service.js";

export const listarJogos = async () => {
  try {
    const jogos = await getJogos();

    return {
      statusCode: 200,
      body: JSON.stringify({
        data: jogos,
      }),
    };
  } catch (error) {
    console.error("Erro ao listar jogos:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Erro interno ao buscar jogos",
      }),
    };
  }
};

export const criarJogo = async (body) => {
  try {
    const { nome, categoria } = body || {};

    // validação
    if (!nome || !categoria) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Nome e categoria são obrigatórios",
        }),
      };
    }

    const novoJogo = await addJogo(nome, categoria);

    return {
      statusCode: 201,
      body: JSON.stringify({
        data: novoJogo,
      }),
    };
  } catch (error) {
    console.error("Erro ao criar jogo:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Erro interno ao criar jogo",
      }),
    };
  }
};

export const deletarJogo = async (id) => {
  try {
    if (!id) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "ID é obrigatório",
        }),
      };
    }

    const sucesso = await removeJogo(id);

    if (!sucesso) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: "Jogo não encontrado",
        }),
      };
    }

    return {
      statusCode: 204,
      body: "",
    };
  } catch (error) {
    console.error("Erro ao deletar jogo:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Erro interno ao deletar jogo",
      }),
    };
  }
};

export const atualizarJogo = async (id, body) => {
  try {
    if (!id) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "ID é obrigatório",
        }),
      };
    }

    const { nome, categoria } = body || {};

    if (!nome && !categoria) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Informe ao menos nome ou categoria para atualizar",
        }),
      };
    }

    const jogoAtualizado = await updateJogo(id, nome, categoria);

    if (!jogoAtualizado) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: "Jogo não encontrado",
        }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        data: jogoAtualizado,
      }),
    };
  } catch (error) {
    console.error("Erro ao atualizar jogo:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Erro interno ao atualizar jogo",
      }),
    };
  }
};
