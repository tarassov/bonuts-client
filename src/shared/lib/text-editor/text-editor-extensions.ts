import { Extension, Node } from "@tiptap/core";
import { history, redo, undo } from "@tiptap/pm/history";

export enum TextEditorNodeName {
	Document = "doc",
	Paragraph = "paragraph",
	Text = "text",
}

const Document = Node.create({ name: TextEditorNodeName.Document, topNode: true, content: `${TextEditorNodeName.Paragraph}+` });
const Paragraph = Node.create({
	name: TextEditorNodeName.Paragraph,
	group: "block",
	content: "inline*",
	parseHTML: () => [{ tag: "p" }, { tag: "div" }],
	renderHTML: () => ["p", 0],
});
const Text = Node.create({ name: TextEditorNodeName.Text, group: "inline" });

const EditHistory = Extension.create({
	addProseMirrorPlugins: () => [history()],
	addKeyboardShortcuts() {
		return {
			"Mod-z": () => undo(this.editor.state, this.editor.view.dispatch),
			"Mod-Shift-z": () => redo(this.editor.state, this.editor.view.dispatch),
			"Mod-y": () => redo(this.editor.state, this.editor.view.dispatch),
		};
	},
});

export const textEditorExtensions = [Document, Paragraph, Text, EditHistory];
