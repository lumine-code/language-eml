# language-eml

Email message language support.

## Features

- **Grammars**: provides Tree-sitter grammars.
- **Headers**: highlights addresses, encoded words, delivery routes, authentication results and MIME parameters.
- **Embedded content**: uses installed HTML, XML, JSON, Diff and EML grammars for unencoded parts.
- **MIME**: distinguishes nested boundaries, media types, transfer encodings and quoted replies.
- **Folding**: collapses headers, message parts and encoded attachments.
- **Templates**: expands plain text, HTML, multipart and attachment snippets.

![MIME headers, boundaries and transfer encodings in a message.](.github/demo.png)

## Installation

To install `language-eml` search for it in the Install pane of the Lumine settings, or run the command `lumine --install lumine-code/language-eml`.

## Reading email

Open an `.eml` file with Text Editor to inspect its source. The grammar also recognizes extensionless messages starting with distinctive mail headers. Use `eml`, `emlhtml`, `emlmulti` or `emlattach` with the snippets package to start a message. Install `eml-preview` separately to read the decoded message and save its attachments.

## Contributing

Got ideas to make this package better, found a bug, or want to help add new features? Just drop your thoughts on GitHub. Any feedback is welcome!
