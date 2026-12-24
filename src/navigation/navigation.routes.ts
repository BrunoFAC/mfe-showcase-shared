/** Joins a boundary with a relative segment ("" = remote home). */
export const joinPaths = (base: string, sub: string) => {
	const left = base.endsWith("/") ? base.slice(0, -1) : base;
	const right = sub.startsWith("/") ? sub.slice(1) : sub;
	return right ? `${left}/${right}` : left;
};
