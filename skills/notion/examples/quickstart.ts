import { Client, isNotionClientError, APIErrorCode } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY! });

export async function listAllBlockChildren(blockId: string) {
  const results: unknown[] = [];
  let cursor: string | undefined = undefined;

  do {
    try {
      const response = await notion.blocks.children.list({
        block_id: blockId,
        start_cursor: cursor,
        page_size: 100,
      });
      results.push(...response.results);
      cursor = response.has_more ? (response.next_cursor ?? undefined) : undefined;
    } catch (err) {
      if (isNotionClientError(err) && err.code === APIErrorCode.RateLimited) {
        await new Promise((r) => setTimeout(r, 1000));
        continue;
      }
      throw err;
    }
  } while (cursor);

  return results;
}
