(field) @entity.other.attribute-name.eml
":" @punctuation.separator.key-value.eml
(header (field) @_field (value) @entity.name.section.subject.eml
  (#match? @_field "^[Ss][Uu][Bb][Jj][Ee][Cc][Tt]$"))
(header (field) @_field (value) @constant.other.date.eml
  (#match? @_field "^[Dd][Aa][Tt][Ee]$"))
(header (field) @_field (value) @string.other.address.eml
  (#match? @_field "^([Ff]rom|[Tt]o|[Cc][Cc]|[Bb]cc|[Rr]eply-[Tt]o|[Ss]ender)$"))
(header (field) @_field (value) @constant.other.id.eml
  (#match? @_field "^([Mm]essage-[Ii][Dd]|[Ii]n-[Rr]eply-[Tt]o|[Rr]eferences)$"))
(media_type) @support.type.mime.eml
(encoding) @constant.language.encoding.eml
[(first_boundary) (boundary) (closing_boundary)] @keyword.control.boundary.eml
(base64) @comment.block.base64.eml
(quoted_printable) @string.unquoted.quoted-printable.eml
(quote) @markup.quote.eml
