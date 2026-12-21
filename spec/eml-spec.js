describe("EML grammar", () => {
  beforeEach(async () => {
    await lumine.packages.activatePackage("language-eml");
  });
  async function parse(text) {
    const editor = await lumine.workspace.open("sample.eml", { opener: "text-editor" });
    editor.setText(text);
    const mode = editor.getBuffer().getLanguageMode();
    await mode.ready;
    await mode.atGrammarSettlement();
    expect(editor.getGrammar().scopeName).toBe("text.eml");
    expect(editor.getSyntaxNodeAtBufferPosition([0, 0], (n) => !n.parent).hasError).toBe(false);
    return editor;
  }
  it("recognizes fields, continued values, quotes and dates", async () => {
    const editor = await parse(
      "From: Ava <ava@example.org>\r\nSubject: Design\r\n review\r\nDate: Wed, 16 Dec 2026 10:30:00 +0100\r\n\r\nHi\r\n> Earlier\r\n",
    );
    for (const [row, col, scope] of [
      [0, 0, "entity.other.attribute-name"],
      [0, 8, "string.other.address"],
      [2, 2, "entity.name.section.subject"],
      [3, 8, "constant.other.date"],
      [6, 1, "markup.quote"],
    ]) {
      expect(editor.scopeDescriptorForBufferPosition([row, col]).getScopesArray()).toContain(
        scope + ".eml",
      );
    }
  });
  it("folds a large attachment as one block and preserves the closing delimiter", async () => {
    const editor = await parse(
      'Content-Type: multipart/mixed;\n boundary="a"\n\n--a\nContent-Transfer-Encoding: base64\n\n' +
        "YWJj\n".repeat(24000) +
        "--a--\n",
    );
    const payload = editor.getSyntaxNodeAtBufferPosition([30, 1], (n) => n.type === "base64");
    expect(payload.startPosition.row).toBe(6);
    expect(payload.endPosition.row).toBe(24006);
    expect(editor.isFoldableAtBufferRow(6)).toBe(true);
    expect(editor.scopeDescriptorForBufferPosition([24006, 1]).getScopesArray()).toContain(
      "keyword.control.boundary.eml",
    );
  });
});
