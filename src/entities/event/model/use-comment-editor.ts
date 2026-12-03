import { useMemo } from "react";

import { useTextEditor } from "@/shared/lib/text-editor";

import { commentEditorExtensions, createCommentDocument, createCommentInlineContent } from "../lib/comment-editor";

import { useBntTranslate } from "@/hooks/use-bnt-translate";

type TCommentEditorOptions = Omit<Parameters<typeof useTextEditor>[0], "extensions" | "toDocument">;

export function useCommentEditor(options: TCommentEditorOptions) {
	const { t } = useBntTranslate();
	const extensions = useMemo(() => commentEditorExtensions(t), [t]);
	const { mountRef, rememberSelection, insertContent } = useTextEditor({
		...options,
		extensions,
		toDocument: createCommentDocument,
	});

	return { mountRef, rememberSelection, insertArt: (art: string) => insertContent(createCommentInlineContent(art)) };
}
