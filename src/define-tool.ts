import type { ZodRawShapeCompat } from "@modelcontextprotocol/sdk/server/zod-compat.js";
import type { AnyMcpTool, McpTool } from "./types.js";

/** 도구를 정의한다. input 형상에서 handler 인자 타입이 추론된다. */
export function defineTool<D, Shape extends ZodRawShapeCompat>(tool: McpTool<D, Shape>): AnyMcpTool<D> {
  return tool as unknown as AnyMcpTool<D>;
}

/**
 * `principal.data` 타입 D 를 고정한 defineTool 을 만든다.
 * defineTool 은 D 를 직접 적으면 input 형상까지 함께 적어야 하지만, 이 함수가 돌려준 정의 함수는 형상을 추론한다.
 */
export function createToolDefiner<D>() {
  return <Shape extends ZodRawShapeCompat>(tool: McpTool<D, Shape>): AnyMcpTool<D> => defineTool(tool);
}
