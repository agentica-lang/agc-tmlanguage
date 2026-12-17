# SYNTAX TEST "source.agentica" "attributes: @Derive and @Derivation"

@Derive(to_map, Orm.row)
# <- punctuation.definition.annotation.agentica
#^^^^^^ storage.type.annotation.agentica
#      ^ punctuation.section.parens.agentica
#       ^^^^^^ entity.name.function.agentica
#             ^ punctuation.separator.comma.agentica
#               ^^^ entity.name.namespace.agentica
#                  ^ punctuation.accessor.agentica
#                   ^^^ entity.name.function.agentica
#                      ^ punctuation.section.parens.agentica
struct User
# <------ storage.type.struct.agentica
  name: String
end

## The row of a type.
@Derivation(row)
# <- punctuation.definition.annotation.agentica
#^^^^^^^^^^ storage.type.annotation.agentica
#           ^^^ entity.name.function.agentica
def row_schema[T]() -> String
# <--- storage.type.function.agentica
  "x"
end

@Derive(yaml, key) # both methods
# <- meta.attribute.agentica
#                  ^^^^^^^^^^^^^^ comment.line.number-sign.agentica
#             ^^^ entity.name.function.agentica
struct Pen
end

module Tools
  @Derive(Orm.row)
#  ^^^^^^ storage.type.annotation.agentica
#         ^^^ entity.name.namespace.agentica
  struct Box[T]
  end
end

def f() -> Void
  puts("@Derive(row)")
#       ^^^^^^^^^^^^ string.quoted.double.agentica
#       ^^^^^^^^^^^^ - meta.attribute.agentica
  # @Derive(row)
# ^^^^^^^^^^^^^^ comment.line.number-sign.agentica
end
