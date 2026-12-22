(field) @entity.other.attribute-name.eml
[":" (type_separator) (encoding_separator)] @punctuation.separator.key-value.eml
(header (field) @_field (value) @entity.name.section.subject.eml
  (#match? @_field "^[Ss][Uu][Bb][Jj][Ee][Cc][Tt]$"))
(header (field) @_field (value) @constant.other.date.eml
  (#match? @_field "^[Dd][Aa][Tt][Ee]$"))
(header (field) @_field (value) @constant.other.id.eml
  (#match? @_field "^([Mm]essage-[Ii][Dd]|[Ii]n-[Rr]eply-[Tt]o|[Rr]eferences)$"))
(header (field) @support.type.header.auth.eml (authentication))
((field) @variable.other.custom-header.eml (#match? @variable.other.custom-header.eml "^[Xx]-"))
(address_list) @string.other.address.eml
(display_name) @entity.name.person.eml
(email_address) @string.other.address.eml
(encoded_word) @constant.character.encoded-word.eml
(date) @constant.other.date.eml
(time) @constant.other.time.eml
(timezone) @constant.numeric.zone.eml
(route_keyword) @keyword.control.route.eml
(host) @entity.name.host.eml
[(ipv4) (ipv6)] @constant.numeric.address.eml
(auth_result) @constant.language.authentication.eml
(mime_type) @support.type.mime.eml
(disposition_type) @storage.type.disposition.eml
(parameter_name) @variable.parameter.mime.eml
(parameter_value) @string.quoted.parameter.eml
(transfer_encoding) @constant.language.encoding.eml
[(first_boundary) (boundary) (closing_boundary)] @keyword.control.boundary.eml
(base64) @comment.block.base64.eml
(quoted_printable) @string.unquoted.quoted-printable.eml
(delivery_status) @meta.delivery-status.eml
(quote) @markup.quote.eml
