module.exports = {
  version: 1,
  dependencies: ["language-html"],
  viewport: { width: 950, height: 740 },
  async prepare({ open, state }) {
    state.editor = await open("Review.eml");
    const mode = state.editor.getBuffer().getLanguageMode();
    await mode.ready;
    await mode.atGrammarSettlement();
  },
  scenes: [
    {
      id: "syntax",
      file: "demo.png",
      caption: "MIME headers, boundaries and transfer encodings in a message.",
      async run({ state }) {
        state.editor.setCursorBufferPosition([0, 0]);
      },
      ready({ state }) {
        return (
          state.editor.getGrammar().scopeName === "text.eml" &&
          state.editor
            .scopeDescriptorForBufferPosition([8, 1])
            .getScopesArray()
            .includes("keyword.control.boundary.eml")
        );
      },
    },
  ],
};
