# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.7.0] - 2026-12-17

Agentica 0.46.0. CI and the publish workflow check out Agentica at the commit of 0.46.0.

### Added

- `comptime` (`comptime if`, `comptime for`) is `keyword.control.comptime.agentica`; the language configuration indents after `comptime if` and `comptime for`, as after `if` and `for`.
- `host module Name ... end` (Agentica 0.44.0): `host` and `module` are `storage.type.module.agentica`, the name is `entity.name.namespace.agentica`, and `resource Name` and the `def` lines are scoped as in an `extern` block. `host` and `resource` stay plain names elsewhere, and the language configuration indents after a `host module` line.
- Attributes: a line that starts with `@Name(...)` is `meta.attribute.agentica`, with the `@` as `punctuation.definition.annotation.agentica`, the name as `storage.type.annotation.agentica` and each group name, alone or after an import alias (`Orm.row`), as a function name (`@Derive(to_map, Orm.row)`, `@Derivation(row)`). Spaces after the `@`, around the `.` and inside the parentheses are allowed, as the language does.

## [0.6.0] - 2026-11-30

Agentica 0.40.0. CI and the publish workflow check out Agentica at the commit of 0.40.0.

### Added

- Tests for a `|>` that starts a line, the form `agentica fmt` writes for a pipe chain: the operator and the call after it are scoped as in a one-line pipe.

### Fixed

- A variable named `module` (`module = x`, `module: String`, `module.name`) no longer indents the next line; only a `module Name` line does.
- A `case` that gives a value (`text = case r`, `return case r`) and an `extern` block indent the next line, so their `end` lines up.

## [0.5.0] - 2026-11-25

Agentica 0.38.0.

### Added

- Safe navigation: `&.` is `keyword.operator.safe-navigation.agentica`, and the name after it is scoped as after `.` (`o&.name`, `o&.name(args)`, `a&.b&.c`, a line that starts with `&.name`).

### Changed

- CI and the publish workflow check out Agentica at the commit of 0.38.0.

## [0.4.2] - 2026-11-20

### Added

- Agentica icon for the VS Code extension and its Marketplace listing.
- GitHub syntax highlighting for `.agc` files using the Ruby grammar.

### Fixed

- Update the README with the Marketplace installation link.

## [0.4.1] - 2026-11-20

### Fixed

- Point links to the Agentica repository and tracking issue at the `agentica-lang` organization.

## [0.4.0] - 2026-11-16

Agentica 0.33.0.

### Added

- `extern` and `extern module` blocks: `extern`, `module`, `compute`, `resource` and `callback` are keywords where a member starts, `free:` and `free_ref:` are named, the resource name is a type and its free function a function, callback parameters are parameters, and `out` and `...` in a signature have their own scopes.
- The body of a `<<~EAG` template is raw text (no `#{}` interpolation, no escapes), with its `<% %>`, `<%=`, `<%==`, `<%-`, `<%#`, `<%%` and `<%@ escape %>` tags scoped; a `#` comment in a tag stops before `%>`.

### Changed

- CI and the publish workflow check out Agentica at the commit of 0.33.0.

[0.7.0]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.7.0
[0.6.0]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.6.0
[0.5.0]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.5.0
[0.4.2]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.4.2
[0.4.1]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.4.1
[0.4.0]: https://github.com/agentica-lang/agc-tmlanguage/releases/tag/0.4.0
