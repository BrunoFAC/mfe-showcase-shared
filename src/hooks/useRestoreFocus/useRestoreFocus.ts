import { useEffect, useState } from "react";

const focusedElement = () =>
	document.activeElement instanceof HTMLElement ? document.activeElement : null;

/**
 * Remembers the element focused when the component first renders and focuses it again on
 * unmount. Dialogs that leave the tree on close never run Mantine's own focus return (S4).
 */
export const useRestoreFocus = () => {
	const [previous] = useState(focusedElement);

	useEffect(
		() => () => {
			previous?.focus();
		},
		[previous],
	);
};
