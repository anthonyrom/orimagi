# Changelog

## Next release

Orimagi is a fork of Origami. Earlier changes are in [Origami's changelog](https://github.com/hazymorning/origami/blob/main/CHANGELOG.md).

- The theme is now Orimagi and the modules are `orimagi_base`, `orimagi_button` and so on, each with a new patch version. The look hasn't changed.

### Updating from Origami

1. Add the new modules. The old ones can stay installed beside them.
2. In the YAML of every card, change `origami_` to `orimagi_` in the module names and options. `custom:origami-...` cards and `origami_header: toggle` keep their names.
3. Pick **Orimagi** under **Theme** in the user profile.
