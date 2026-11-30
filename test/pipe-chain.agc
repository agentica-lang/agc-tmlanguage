# SYNTAX TEST "source.agentica" "pipe chains over several lines"

def main(xs: List[Int]) -> Void
  total = xs
    |> map(&double)
#   ^^ keyword.operator.pipe.agentica
#      ^^^ entity.name.function.agentica
#          ^ keyword.operator.reference.agentica
    # a comment between
    |> sum()
#   ^^ keyword.operator.pipe.agentica
#      ^^^ entity.name.function.agentica
  puts(
    xs
      |> map(&double)
#     ^^ keyword.operator.pipe.agentica
#        ^^^ entity.name.function.agentica
      |> join(",")
#     ^^ keyword.operator.pipe.agentica
#        ^^^^ entity.name.function.agentica
  )
  xs.each do |x|
    y = x
      |> to_s()
#     ^^ keyword.operator.pipe.agentica
#        ^^^^ entity.name.function.agentica
    puts(y)
#   ^^^^ entity.name.function.agentica
  end
  z = 1
#     ^ constant.numeric.integer.agentica
end
