((html) @injection.owner @injection.content
  (#set! injection.language "html"))

((xml) @injection.owner @injection.content
  (#set! injection.language "xml"))

((json) @injection.owner @injection.content
  (#set! injection.language "json"))

((diff) @injection.owner @injection.content
  (#set! injection.language "diff"))

((embedded_message) @injection.owner @injection.content
  (#set! injection.language "eml"))
