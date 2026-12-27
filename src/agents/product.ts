/**
 * The product of a run.
 *
 * A client names its product in the `x-agentiff-product` header. The
 * middleware puts a valid id in the run context, and the agent sends it to
 * the Rig API: `user_context.product_id` when it creates a session and
 * `product_id` with each message. The server checks that the product exists.
 */

/** The request header that names the product. */
export const PRODUCT_HEADER = "x-agentiff-product";

/** The run context entry type that carries the product id. */
export const PRODUCT_CONTEXT_TYPE = "agentiff_product";

/** A short token: lowercase letters, digits and `-`, at most 64 characters. */
const PRODUCT_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;

/**
 * The product id of a header value, or `undefined` when the value is
 * missing, repeated or not a short token.
 */
export function productIdFromHeader(
	value: string | string[] | undefined,
): string | undefined {
	if (typeof value !== "string") return undefined;
	const id = value.trim();
	return PRODUCT_ID_PATTERN.test(id) ? id : undefined;
}

/** The run context entry of the product header, or none. */
export function productContext(
	headers: Record<string, string | string[] | undefined>,
): Array<{ type: string; value: string }> {
	const id = productIdFromHeader(headers[PRODUCT_HEADER]);
	return id ? [{ type: PRODUCT_CONTEXT_TYPE, value: id }] : [];
}

/** The product id of a run context, checked again, or `undefined`. */
export function productIdFromContext(
	context: ReadonlyArray<{ type: string; value: unknown }>,
): string | undefined {
	const entry = context.find((c) => c.type === PRODUCT_CONTEXT_TYPE);
	return typeof entry?.value === "string"
		? productIdFromHeader(entry.value)
		: undefined;
}
