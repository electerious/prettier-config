import javascriptPlugin from './javascript-plugin.js'

export default {
  endOfLine: 'auto',
  jsdocCapitalizeDescription: false,
  jsdocCommentLineStrategy: 'multiline',
  plugins: [javascriptPlugin, 'prettier-plugin-css-order', 'prettier-plugin-packagejson'],
  printWidth: 120,
  quoteProps: 'consistent',
  semi: false,
  singleQuote: true,
}
