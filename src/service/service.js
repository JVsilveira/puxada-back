import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({
  region: "us-east-2",
});

const ddb = DynamoDBDocumentClient.from(client);

const TABLE_NAME = "Jogos";

export const getJogos = async () => {
  const data = await ddb.send(
    new ScanCommand({
      TableName: TABLE_NAME,
    }),
  );

  return data.Items || [];
};

export const addJogo = async (nome, categoria) => {
  const novoJogo = {
    id: uuidv4(),
    nome,
    categoria,
  };

  await ddb.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: novoJogo,
    }),
  );

  return novoJogo;
};

export const removeJogo = async (id) => {
  console.log("Tentando deletar ID:", id);

  try {
    await ddb.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { id },
        ConditionExpression: "attribute_exists(id)",
      }),
    );

    return true;
  } catch (error) {
    console.error("Erro ao deletar:", error);

    if (error.name === "ConditionalCheckFailedException") {
      return false;
    }

    throw error;
  }
};

export const updateJogo = async (id, nome, categoria) => {
  if (!nome && !categoria) {
    return null;
  }

  let updateExpression = "set";
  const expressionValues = {};

  if (nome) {
    updateExpression += " nome = :n,";
    expressionValues[":n"] = nome;
  }

  if (categoria) {
    updateExpression += " categoria = :c,";
    expressionValues[":c"] = categoria;
  }

  updateExpression = updateExpression.slice(0, -1);

  try {
    const result = await ddb.send(
      new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: updateExpression,
        ExpressionAttributeValues: expressionValues,
        ConditionExpression: "attribute_exists(id)",
        ReturnValues: "ALL_NEW",
      }),
    );

    return result.Attributes;
  } catch (error) {
    if (error.name === "ConditionalCheckFailedException") {
      return null;
    }
    throw error;
  }
};
