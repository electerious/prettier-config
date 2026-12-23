import * as jsdocPlugin from 'prettier-plugin-jsdoc'
import organizeImportsPlugin from 'prettier-plugin-organize-imports'

const parsers = { ...organizeImportsPlugin.parsers, ...jsdocPlugin.parsers }

// Both plugins override the same parsers, so run import organization before JSDoc formatting.
for (const name of ['babel', 'babel-ts', 'typescript']) {
  const jsdocParser = jsdocPlugin.parsers[name]
  const organizeImportsParser = organizeImportsPlugin.parsers[name]

  parsers[name] = {
    ...jsdocParser,
    preprocess(text, options) {
      return jsdocParser.preprocess(organizeImportsParser.preprocess(text, options), options)
    },
  }
}

export default {
  ...jsdocPlugin,
  options: { ...organizeImportsPlugin.options, ...jsdocPlugin.options },
  parsers,
}
