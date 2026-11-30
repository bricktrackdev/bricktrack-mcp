export type ParamType =
  "string" | "integer" | "number" | "boolean" | "array" | "object";

export interface ParamEntry {
  readonly name: string;
  readonly type: ParamType;
  readonly items?: ParamType;
  readonly required: boolean;
  readonly description: string;
  readonly enum?: readonly string[];
  readonly default?: unknown;
  /** An explicit null is sent (target_price: null removes the target price). */
  readonly nullable?: boolean;
}

export interface EndpointEntry {
  readonly name: string;
  readonly title: string;
  readonly path: string;
  readonly methods: readonly ("GET" | "POST" | "PATCH" | "DELETE")[];
  readonly description: string;
  readonly params: readonly ParamEntry[];
  /** The hosted MCP server's annotations for this tool. */
  readonly hints?: {
    readonly readOnlyHint: boolean;
    readonly destructiveHint: boolean;
    readonly idempotentHint?: boolean;
    readonly openWorldHint: boolean;
  };
}
