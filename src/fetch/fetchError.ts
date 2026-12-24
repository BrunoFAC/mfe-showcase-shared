/** A non-2xx response; carries the parsed body so handlers can read the correlation id synchronously. */
export class FetchError extends Error {
	readonly body: unknown;
	readonly status: number;

	constructor(status: number, body: unknown) {
		super(`Request failed with status ${status}`);
		this.name = "FetchError";
		this.status = status;
		this.body = body;
	}
}
