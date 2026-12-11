# dsh-plugin-plain-language

A DeepSeek Harness bundle that adds a **plain-language** skill (`plain-language`): answers a
non-technical reader can act on.

Once the bundle is installed and enabled, the skill is available in every session:

- Invoke it explicitly with `/plain-language`.
- Or let it load when you say you are new to this, that you did not understand, or that you want
  a simpler explanation.

## What it changes in an answer

- The first sentence gives the conclusion or the next step.
- A term is defined inline the first time it appears.
- A procedure becomes numbered steps; each step names one action and says what appears after it.
- Code, commands, file paths, error text, and on-screen English labels stay verbatim, explained
  next to the original.
- Risk warnings about deleting, overwriting, paying, or sharing private data are kept even when
  they are hard to say simply.
- A concept is explained in three layers: one sentence, one analogy, one example from the
  reader's situation.

## Limitations

- It shapes how an agent writes; it does not shorten the work or skip verification.
- It never rewrites code, commands, or paths into prose, so a plain-language answer can still
  contain exact technical strings.
- A user- or project-level skill with the same name `plain-language` takes precedence over this
  bundled one.
- Turning the bundle off removes the skill; nothing is written to your files or settings.

## Install

- **Plugins** → **Add plugin** → choose this package directory, or
- add an index that lists this bundle and install it from **Discover**.

## Publishing

```sh
npm publish
```

Then list the package in a plugin index (`index.json`) and host that file on any static host; add
the index URL under **Plugins** → **Discover** → **Add index source**.

## License

MIT
