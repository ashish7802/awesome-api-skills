import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(
  new DynamoDBClient({ region: process.env.AWS_REGION || "us-east-1" })
);

export async function queryOrdersByCustomer(tableName: string, customerId: string) {
  const result = await ddb.send(
    new QueryCommand({
      TableName: tableName,
      IndexName: "customerId-createdAt-index",
      KeyConditionExpression: "customerId = :cid",
      ExpressionAttributeValues: { ":cid": customerId },
      Limit: 25,
      ScanIndexForward: false,
    })
  );
  return result.Items ?? [];
}
