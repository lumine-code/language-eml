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

  it("recognizes strong first-line mail signatures without claiming ordinary text", () => {
    for (const first of [
      "Return-Path: <sender@example.org>",
      "From: Ana <ana@example.org>",
      "Received: by mx.example.org",
      "MIME-Version: 1.0",
    ]) {
      expect(lumine.grammars.selectGrammar("cur/148:2,S", first).scopeName).toBe("text.eml");
    }
    expect(lumine.grammars.selectGrammar("notes", "Subject: documentation").scopeName).not.toBe(
      "text.eml",
    );
  });
  it("recognizes structured MIME, route and authentication fields", async () => {
    const editor = await parse(
      "Received: from host.test [192.0.2.1]\n by mx.test; Mon, 21 Dec 2026 10:00:00 +0100\nAuthentication-Results: mx.test; spf=pass\nSubject: =?UTF-8?Q?Ren=C3=A9?=\nContent-Type: text/plain; charset=UTF-8\nContent-Disposition: attachment;\n filename*=utf-8''plan-%C5%82.txt\n\nHi",
    );
    for (const [row, col, type] of [
      [0, 12, "route_keyword"],
      [0, 17, "host"],
      [0, 28, "ipv4"],
      [1, 32, "time"],
      [2, 34, "auth_result"],
      [3, 12, "encoded_word"],
      [4, 17, "mime_type"],
      [6, 3, "parameter_name"],
      [6, 18, "parameter_value"],
    ]) {
      expect(editor.getSyntaxNodeAtBufferPosition([row, col], (n) => n.type === type)?.type)
        .withContext(type)
        .toBe(type);
    }
  });
  it("injects only plain MIME bodies, updating the language after a header edit", async () => {
    for (const lang of ["html", "json", "xml", "diff"])
      await lumine.packages.activatePackage("language-" + lang);
    const editor = await parse("Content-Type: text/html\n\n<h1>Report</h1>\n");
    const scopes = () =>
      editor.languageMode.getAllInjectionLayers().map((layer) => layer.grammar.scopeName);
    expect(scopes()).toContain("text.html.basic");
    for (const [mime, body, scope] of [
      ["application/json", '{"x":true}', "source.json"],
      ["application/xml", "<x/>", "text.xml"],
      ["text/x-diff", "--- old\n+++ new", "source.diff"],
      ["message/rfc822", "From: user@example.org\n\nText", "text.eml"],
    ]) {
      editor.setText("Content-Type: " + mime + "\n\n" + body + "\n");
      await editor.languageMode.atGrammarSettlement();
      expect(scopes()).withContext(mime).toContain(scope);
    }
    for (const encoding of ["base64", "quoted-printable"]) {
      editor.setText(
        "Content-Transfer-Encoding: " + encoding + "\nContent-Type: text/html\n\nPGI+\n",
      );
      await editor.languageMode.atGrammarSettlement();
      expect(scopes()).not.toContain("text.html.basic");
    }
  });
});
