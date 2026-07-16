import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('current professional profile is fact-closed and consistent', async () => {
  const [profile, resume, ascii, welcome, page, config, about] = await Promise.all([
    read('app/data/profile.ts'),
    read('app/data/resume.ts'),
    read('app/data/ascii.ts'),
    read('app/components/terminal/TerminalWelcome.vue'),
    read('app/pages/index.vue'),
    read('nuxt.config.ts'),
    read('app/components/content/ContentAbout.vue'),
  ])

  assert.match(profile, /title: 'Software Engineer'/)
  assert.match(profile, /company: 'Dell Technologies'/)
  assert.match(resume, /id: 'dell'[\s\S]*company: 'Dell Technologies'[\s\S]*role: 'Software Engineer'[\s\S]*duration: 'Present'/)
  assert.equal((resume.match(/duration: 'Present'/g) ?? []).length, 1)
  assert.match(resume, /id: 'cpf'[\s\S]*duration: 'Previous Internship'/)

  const publicCopy = [ascii, welcome, page, config].join('\n')
  assert.match(publicCopy, /Software Engineer/)
  assert.match(publicCopy, /Dell Technologies/)
  assert.doesNotMatch(publicCopy, /AI\/ML Engineer & Data Enthusiast/)
  assert.match(about, /Second major in Data Science & Analytics/)
  assert.doesNotMatch([profile, about].join('\n'), /\bgraduate\b/i)
})
test('recent GitHub projects and running interest are present', async () => {
  const resume = await read('app/data/resume.ts')

  assert.match(resume, /id: 'workflow-skills'[\s\S]*https:\/\/github\.com\/Etherea7\/workflow-skills/)
  assert.match(resume, /id: 'toto-gen-site'[\s\S]*https:\/\/github\.com\/Etherea7\/TotoGenSite/)
  assert.match(resume, /name: 'Running & Fitness'/)
  assert.match(resume, /Recently started running and enjoying the process of building consistency and endurance\./)
})
