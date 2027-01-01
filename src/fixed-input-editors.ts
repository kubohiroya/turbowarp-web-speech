import { createFixedInputOwnerEditors } from "@kubohiroya/turbowarp-extension-data-editor";
import schemas from "../schemas/block-editor-fixed-inputs.schema.json" with { type: "json" };

const editors = createFixedInputOwnerEditors({
  extensionId: "kubohiroyawebspeech",
  repository: "turbowarp-web-speech",
  schemas,
});

export const fixedInputEditorOptions = editors.options;
export const registerFixedInputEditors = editors.register;
