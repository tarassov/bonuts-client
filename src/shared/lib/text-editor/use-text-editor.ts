import { useEffect, useRef } from "react";

import { Editor, type Extensions, type JSONContent, type Range } from "@tiptap/core";

type TTextEditorOptions = {
	value: string;
	extensions: Extensions;
	toDocument: (value: string) => JSONContent;
	labelId?: string;
	label?: string;
	keyShortcuts?: string;
	isReadOnly?: boolean;
	descriptionId?: string;
	isRequired?: boolean;
	isInvalid?: boolean;
	onChange: (value: string) => void;
	onBlur?: () => void;
	onEditorElement?: (element: HTMLElement | null) => void;
};

const TEXT_OPTIONS = { blockSeparator: "\n" };

export function useTextEditor({
	value,
	extensions,
	toDocument,
	labelId,
	label,
	keyShortcuts,
	isReadOnly = false,
	descriptionId,
	isRequired = false,
	isInvalid = false,
	onChange,
	onBlur,
	onEditorElement,
}: TTextEditorOptions) {
	const mountRef = useRef<HTMLDivElement>(null);
	const editorRef = useRef<Editor | null>(null);
	const savedSelection = useRef<Range | null>(null);

	useEffect(() => {
		if (!mountRef.current) return;

		const editor = new Editor({
			element: mountRef.current,
			extensions,
			editorProps: {
				attributes: {
					role: "textbox",
					"aria-multiline": "true",
					"aria-required": String(isRequired),
					...(labelId && { "aria-labelledby": labelId }),
					...(label && { "aria-label": label }),
					...(keyShortcuts && { "aria-keyshortcuts": keyShortcuts }),
					...(descriptionId && { "aria-describedby": descriptionId }),
				},
			},
			onUpdate: ({ editor }) => onChange(editor.getText(TEXT_OPTIONS)),
			onBlur,
		});
		editorRef.current = editor;
		onEditorElement?.(editor.view.dom);

		return () => {
			savedSelection.current = null;
			editorRef.current = null;
			onEditorElement?.(null);
			editor.destroy();
		};
	}, [descriptionId, extensions, isRequired, keyShortcuts, label, labelId, onBlur, onChange, onEditorElement]);

	useEffect(() => {
		const editor = editorRef.current;
		if (!editor) return;

		editor.view.dom.setAttribute("aria-invalid", String(isInvalid));
		editor.view.dom.setAttribute("aria-readonly", String(isReadOnly));
		if (editor.isEditable === isReadOnly) {
			editor.setEditable(!isReadOnly, false);
		}
		if (editor.getText(TEXT_OPTIONS) !== value) {
			savedSelection.current = null;
			editor.chain().setMeta("addToHistory", false).setContent(toDocument(value), { emitUpdate: false }).run();
		}
	});

	const rememberSelection = () => {
		const editor = editorRef.current;
		if (!editor) return;

		const { dom } = editor.view;
		const selection = dom.ownerDocument.getSelection();
		savedSelection.current = null;
		if (!selection?.anchorNode || !selection.focusNode || !dom.contains(selection.anchorNode) || !dom.contains(selection.focusNode)) return;

		const anchor = editor.view.posAtDOM(selection.anchorNode, selection.anchorOffset);
		const head = editor.view.posAtDOM(selection.focusNode, selection.focusOffset);
		savedSelection.current = { from: Math.min(anchor, head), to: Math.max(anchor, head) };
	};

	const insertContent = (content: JSONContent[]) => {
		const editor = editorRef.current;
		if (!editor?.isEditable) return;

		const selection = savedSelection.current ?? editor.state.selection;
		savedSelection.current = null;
		editor.chain().insertContentAt(selection, content).focus().run();
	};

	return { mountRef, rememberSelection, insertContent };
}
