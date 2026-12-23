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
