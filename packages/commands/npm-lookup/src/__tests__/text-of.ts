import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';

/**
 * Returns the text of a tool-result content item.
 *
 * `CallToolResult['content']` is a discriminated union (text, image, audio, resource, ...), so
 * `.text` is only available after narrowing. Tests that expect text use this helper, which
 * fails the test with a clear message when the item is missing or is not a text item.
 * @param item - Content item from a tool result
 * @returns The item's text
 * @throws When the item is missing or its type is not `text`
 */
export function textOf(item: CallToolResult['content'][number] | undefined): string {
  if (!item || item.type !== 'text') {
    throw new Error(`expected a text content item, got ${item ? item.type : 'nothing'}`);
  }
  return item.text;
}
