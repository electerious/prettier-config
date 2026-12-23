import { ESLint } from 'eslint'
import test from 'node:test'
import { format } from 'prettier'
import config from '../src/index.js'

test('formats JavaScript and organizes imports', async (t) => {
  const input = `import { z, a } from "./module.js";
export const data = {"key": z,a:a};`
  const expected = `import { a, z } from './module.js'
export const data = { key: z, a: a }
`

  const options = { ...config, filepath: 'example.js' }
  t.assert.strictEqual(await format(input, options), expected)
  t.assert.strictEqual(await format(expected, options), expected)
})

test('orders CSS properties', async (t) => {
  const input = '.example{color:red;display:flex;position:absolute;margin:0;}'
  const expected = `.example {
  display: flex;
  position: absolute;
  margin: 0;
  color: red;
}
`

  const options = { ...config, filepath: 'example.css' }
  t.assert.strictEqual(await format(input, options), expected)
  t.assert.strictEqual(await format(expected, options), expected)
})

test('orders package.json properties', async (t) => {
  const input = '{"scripts":{"test":"node --test"},"version":"1.0.0","name":"example"}'
  const expected = `{
  "name": "example",
  "version": "1.0.0",
  "scripts": {
    "test": "node --test"
  }
}
`

  const options = { ...config, filepath: 'package.json' }
  t.assert.strictEqual(await format(input, options), expected)
  t.assert.strictEqual(await format(expected, options), expected)
})

test('organizes imports and formats JSDoc together', async (t) => {
  const input = `import { stat, writeFile, readFile } from "node:fs/promises";
/**
 * Describes a file.
 *
 * @param {string}   filePath  -  path of file
 * @return {Promise<object>}   file description
 */
export const describe = async (filePath) => {
  const content = await readFile(filePath, "utf8");
  const info = await stat(filePath);
  return { content, size: info.size };
}
/** @public */
export const value = 42;`
  const expected = `import { readFile, stat } from 'node:fs/promises'
/**
 * Describes a file.
 *
 * @param {string} filePath - path of file
 * @returns {Promise<object>} file description
 */
export const describe = async (filePath) => {
  const content = await readFile(filePath, 'utf8')
  const info = await stat(filePath)
  return { content, size: info.size }
}
/**
 * @public
 */
export const value = 42
`

  const filepaths = ['example.js', 'example.jsx', 'example.ts', 'example.tsx']
  const results = await Promise.all(
    filepaths.map(async (filepath) => {
      const options = { ...config, filepath }
      const formatted = await format(input, options)
      return { filepath, formatted, repeated: await format(formatted, options) }
    }),
  )
  t.assert.deepStrictEqual(
    results,
    filepaths.map((filepath) => ({ filepath, formatted: expected, repeated: expected })),
  )

  const eslint = new ESLint()
  const [result] = await eslint.lintText(expected, { filePath: 'example.js' })
  t.assert.deepStrictEqual(result.messages, [])
})
