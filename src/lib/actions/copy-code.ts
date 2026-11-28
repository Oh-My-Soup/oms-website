import type { Action } from 'svelte/action';
/** Delegate code-copy controls without hydrating a component per block. */
export const copyCode: Action<HTMLElement, string> = node => {
	const timers = new Set<number>();
	const configure = () => {
		for (const button of node.querySelectorAll<HTMLButtonElement>('button.copy')) {
			button.disabled = navigator.clipboard === undefined;
			if (button.disabled) button.title = 'Copy needs HTTPS';
		}
	};
	const onClick = async (event: MouseEvent) => {
		if (event.target instanceof Element === false) return;
		const button = event.target.closest<HTMLButtonElement>('button.copy');
		if (button === null || node.contains(button) === false) return;
		const code = button.parentElement?.querySelector('code');
		if (code === null || code === undefined || navigator.clipboard === undefined) return;
		try {
			await navigator.clipboard.writeText(code.textContent ?? '');
			button.textContent = 'Copied';
		} catch {
			button.textContent = 'Copy failed';
		}
		const timer = window.setTimeout(() => {
			button.textContent = 'Copy';
			timers.delete(timer);
		}, 1500);
		timers.add(timer);
	};
	configure();
	node.addEventListener('click', onClick);
	return {
		update: configure,
		destroy: () => {
			node.removeEventListener('click', onClick);
			for (const timer of timers) window.clearTimeout(timer);
		},
	};
};
