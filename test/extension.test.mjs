import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));
const manifest = readJson("package.json");
const { languages, grammars } = manifest.contributes;
const [language] = languages;
const [grammar] = grammars;
const config = readJson(language.configuration);

test("the manifest points at the grammar and the language configuration", () => {
  assert.equal(languages.length, 1);
  assert.equal(grammars.length, 1);
  assert.equal(language.id, "agentica");
  assert.deepEqual(language.extensions, [".agc"]);
  assert.equal(grammar.language, language.id);
  assert.ok(existsSync(join(root, language.configuration)));
  assert.ok(existsSync(join(root, grammar.path)));
  assert.equal(readJson(grammar.path).scopeName, grammar.scopeName);
  for (const path of manifest.files) assert.ok(existsSync(join(root, path)), `packaged file missing: ${path}`);
});

test("line comments use #", () => {
  assert.equal(config.comments.lineComment, "#");
});

test("words keep the ? and ! suffix", () => {
  const word = new RegExp(config.wordPattern, "g");
  assert.deepEqual("done? = gets!() + Item.size(1_000.5)".match(word), ["done?", "gets!", "Item", "size", "1_000.5"]);
  assert.deepEqual("ok = a!=b".match(word), ["ok", "a", "b"]);
});

test("indentation follows blocks", () => {
  const increase = new RegExp(config.indentationRules.increaseIndentPattern);
  const decrease = new RegExp(config.indentationRules.decreaseIndentPattern);
  const opens = [
    "def area(shape: Shape) -> Float",
    "def run() -> Void",
    "struct Point",
    "enum Shape[T]",
    "  if total > 10",
    "  elsif ready?",
    "  else",
    "  while xs.any? do",
    "  for x in xs do",
    "  comptime if field.type == Int",
    "  comptime for field in T.members",
    "  comptime for field in T.members do # each field",
    "  case shape",
    "  xs.map do |item|",
    "  ys.each do # comment",
    "  if x # until the end",
    "  if xs.any? do |x| ok?(x) end",
    ") -> Result[HTTP.Response]",
    "module Stock",
    "module Stock # the stock",
    "host module Gpu",
    "host module Gpu # c library",
    "def first(xs: List[Int], d: Int = 0) -> Int",
    "  xs.each { |x|",
    "  f = ->(x) {",
    "  total = xs.map {",
    "  text = case r",
    "  x: Result[Int] = case r",
    "  n += case r",
    "  return case s",
    "extern \"demo\"",
    "extern module \"jobs\" # c library",
  ];
  const stays = [
    "  total = p.x + 1",
    "  xs.map do |item| item * 2 end",
    "  # do",
    "  # comptime if x",
    "host = \"x\"",
    "  resource = 1",
    "  host: String",
    "  comptime_mode = 1",
    "@Derive(to_map, Orm.row)",
    "  done = 1",
    "  endpoint = 2",
    "  foo() # what to do",
    "  label = \"to do\"",
    "    ok(v) -> return v",
    "    error(message) ->",
    "  )",
    "    ) -> return v",
    "def double(n: Int) -> Int = n * 2",
    "def triple(n: Int) -> Int = n * 3",
    "def parse(text: String) -> Result[Int] = try text.to_i",
    "def squares(xs: List[Int]) -> List[Int] = xs.map { |x| x * x }",
    "  return limit if x > limit",
    "  return if x < 0",
    "  break if n > 3",
    "  next if skip?(x)",
    "def label(n: Int) -> String = \"n: #{n}\"",
    "private",
    "  private # helpers below",
    "export Util.helper",
    ") -> Int = 1",
    "  xs.each { |x| puts(x) }",
    "  f = ->(x) { x * 2 }",
    "  module = loaded.modules[key]",
    "    module: String",
    "  module.imports.map do |m| m end",
    "  s = \"x = case\"",
    "  # text = case r",
    "  ok = a == case_of(x)",
    "    |> map(&double)",
    "  total = xs",
  ];
  for (const line of opens) assert.ok(increase.test(line), `should indent after: ${line}`);
  for (const line of stays) assert.ok(!increase.test(line), `should not indent after: ${line}`);
  for (const line of ["end", "  end", "  elsif x", "  else", "}", "  }"]) assert.ok(decrease.test(line), `should outdent: ${line}`);
  for (const line of ["  endpoint = 2", "  ending()", "  elsewhere = 1", "  return x if c", "  next if c"]) {
    assert.ok(!decrease.test(line), `should not outdent: ${line}`);
  }
});

test("Enter after a case arm arrow indents the body", () => {
  const [rule] = config.onEnterRules;
  const before = new RegExp(rule.beforeText);
  assert.equal(rule.action.indent, "indent");
  for (const line of ["    error(message) ->", "    ok(v) if v > 0 -> # body below"]) {
    assert.ok(before.test(line), `should indent after: ${line}`);
  }
  for (const line of ["    ok(v) -> return v", "def area(shape: Shape) -> Float", "  x = y # ->", "  s = \"->\""]) {
    assert.ok(!before.test(line), `should not indent after: ${line}`);
  }
});

test("the indent of a formatted program follows the rules line by line", () => {
  const increase = new RegExp(config.indentationRules.increaseIndentPattern);
  const decrease = new RegExp(config.indentationRules.decreaseIndentPattern);
  const program = `
module Stock
  @Derivation(row)
  def total(items: List[Item]) -> Int
    module = items.first
    label = case module.kind
      Kind.Small -> "small"
      _ -> "big"
    end
    comptime for field in module.members
      comptime if field.type == Int
        puts(field.name)
      else
        puts("other")
      end
    end
    if module.ready?
      return case label
        "small" -> 1
        _ -> 2
      end
    elsif module.late?
      items.each do |item|
        puts(item)
      end
    else
      puts("none")
    end
    0
  end
end
host module Gpu
  resource Buffer
end
extern "demo"
  struct Pair
    x: Int
  end
end
`.split("\n").filter((line) => line.trim());
  const indent = (line) => line.match(/^ */)[0].length;
  for (let i = 1; i < program.length; i++) {
    const [before, line] = [program[i - 1], program[i]];
    const expected = indent(before) + (increase.test(before) ? 2 : 0) - (decrease.test(line) ? 2 : 0);
    assert.equal(indent(line), expected, `indent of "${line.trim()}" after "${before.trim()}"`);
  }
});
