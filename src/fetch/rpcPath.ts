const RPC_BASE_PATH = "/api/rpc";

/** Path of an RPC operation: POST /api/rpc/<Operation>. */
export const toRpcPath = (operation: string) => `${RPC_BASE_PATH}/${operation}`;
