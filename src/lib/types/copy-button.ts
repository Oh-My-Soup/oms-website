/** Inputs for a button that copies text to the clipboard. */
export interface CopyButtonProps {
	/** Text written to the clipboard. */
	text: string;
	/** Accessible label describing what is copied. Defaults to "Copy". */
	label?: string;
}

/** Feedback state shown after a copy attempt. */
export type CopyState = 'idle' | 'copied' | 'failed';
