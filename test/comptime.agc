# SYNTAX TEST "source.agentica" "comptime if and comptime for"

def to_yaml[T](value: T) -> String
  lines: List[String] = []
  comptime for field in T.members
# ^^^^^^^^ keyword.control.comptime.agentica
#          ^^^ keyword.control.loop.agentica
#                    ^^ keyword.control.loop.agentica
    comptime if field.type.optional?
#   ^^^^^^^^ keyword.control.comptime.agentica
#            ^^ keyword.control.conditional.agentica
      lines = lines.push(field.name)
    elsif field.name == "id"
#   ^^^^^ keyword.control.conditional.agentica
      lines = lines.push("id")
    else
#   ^^^^ keyword.control.conditional.agentica
      lines = lines.push("#{field.name}: #{value[field]}")
    end
#   ^^^ keyword.control.agentica
  end
# ^^^ keyword.control.agentica
  comptime for field in T.members do
# ^^^^^^^^ keyword.control.comptime.agentica
  end
  lines.join(",")
end

def not_keywords(x: Int) -> String
  text = "comptime if"
#         ^^^^^^^^^^^^ string.quoted.double.agentica
#         ^^^^^^^^ - keyword.control.comptime.agentica
  x.comptime
#   ^^^^^^^^ variable.other.property.agentica
#   ^^^^^^^^ - keyword.control.comptime.agentica
  x&.comptime
#    ^^^^^^^^ variable.other.property.agentica
  # comptime if
# ^^^^^^^^^^^^^^ comment.line.number-sign.agentica
# ^^^^^^^^^^^^^^ - keyword.control.comptime.agentica
  "#{x.comptime}"
#    ^^^^^^^^^^ meta.embedded.line.agentica
end
