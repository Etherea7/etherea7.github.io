import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('unused GSAP integration is removed', async () => {
  const packageJson = JSON.parse(await read('package.json'))
  assert.equal(packageJson.dependencies?.gsap, undefined)
  assert.equal(packageJson.devDependencies?.gsap, undefined)
  await assert.rejects(access(new URL('../app/plugins/gsap.client.ts', import.meta.url)))
})
test('terminal command views are asynchronously imported', async () => {
  const commands = await read('app/composables/useCommands.ts')
  assert.match(commands, /defineAsyncComponent/)
  assert.match(commands, /defineAsyncComponent\(\(\) => import\(/)
  assert.doesNotMatch(commands, /^import (Terminal|Content).+\.vue'$/m)
})

test('only the used JetBrains Mono font family remains', async () => {
  const [config, tailwind, css, docs] = await Promise.all([
    read('nuxt.config.ts'),
    read('tailwind.config.ts'),
    read('app/assets/css/main.css'),
    read('docs/THEMING.md'),
  ])

  const joined = [config, tailwind, css, docs].join('\n')
  assert.match(config, /JetBrains\+Mono/)
  assert.doesNotMatch(joined, /Space\+Grotesk|Space Grotesk|Silkscreen|font-display|font-pixel/)
})
