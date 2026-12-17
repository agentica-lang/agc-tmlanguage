# SYNTAX TEST "source.agentica" "host modules"

## A serial port host module.
host module Serial
# <---- storage.type.module.agentica
#    ^^^^^^ storage.type.module.agentica
#           ^^^^^^ entity.name.namespace.agentica
  ## A serial port resource.
# ^^^^^^^^^^^^^^^^^^^^^^^^^^ comment.line.documentation.agentica
  resource Port
# ^^^^^^^^ storage.type.resource.agentica
#          ^^^^ entity.name.type.resource.agentica

  def open(port: Int, baud: Int) -> Result[Port]
# ^^^ storage.type.function.agentica
#     ^^^^ entity.name.function.agentica
#          ^^^^ variable.parameter.agentica
#                                   ^^^^^^ entity.name.type.agentica
  def close(port: Port) -> Void
end
# <--- keyword.control.agentica

host module Empty # none
# <---- storage.type.module.agentica
end

def main() -> Void
  host = "x"
# ^^^^ variable.other.readwrite.agentica
  resource = 1
# ^^^^^^^^ variable.other.readwrite.agentica
  Serial.close(Serial.open(1, 9600))
end

def connect(host: String, resource: Int) -> Void
#           ^^^^ variable.parameter.agentica
#           ^^^^ - storage.type.module.agentica
#                         ^^^^^^^^ variable.parameter.agentica
#                         ^^^^^^^^ - storage.type.resource.agentica
end
