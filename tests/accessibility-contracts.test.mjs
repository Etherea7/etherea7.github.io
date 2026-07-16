import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')

test('clickable portfolio surfaces use native buttons', async () => {
  const [card, interests, sidebar] = await Promise.all([
    read('app/components/content/ContentCard.vue'),
    read('app/components/content/ContentInterestsDisplay.vue'),
    read('app/components/terminal/TerminalSidebar.vue'),
  ])

  assert.match(card, /<button[\s\S]*type="button"/)
  assert.match(card, /class="[^"]*w-full[^"]*text-left/)
  assert.match(interests, /<button[\s\S]*v-for="\(interest, index\) in interests"/)
  assert.match(interests, /class="[^"]*w-full[^"]*text-left/)
  assert.match(sidebar, /<button[\s\S]*aria-label="Enlarge profile image"[\s\S]*<img/)
})

test('terminal input exposes combobox and listbox relationships', async () => {
  const input = await read('app/components/terminal/TerminalInput.vue')

  assert.match(input, /role="combobox"/)
  assert.match(input, /aria-autocomplete="list"/)
  assert.match(input, /:aria-expanded=/)
  assert.match(input, /aria-controls="terminal-command-suggestions"/)
  assert.match(input, /:aria-activedescendant=/)
  assert.match(input, /id="terminal-command-suggestions"[\s\S]*role="listbox"/)
  assert.match(input, /role="option"/)
  assert.match(input, /const selectedSuggestion = showSuggestions\.value[\s\S]*suggestions\.value\[selectedSuggestionIndex\.value\]/)
})

test('overlays expose dialog semantics and restore focus', async () => {
  const [details, image, layout] = await Promise.all([
    read('app/components/ui/DetailModal.vue'),
    read('app/components/ui/ImageModal.vue'),
    read('app/components/terminal/TerminalLayout.vue'),
  ])

  for (const modal of [details, image]) {
    assert.match(modal, /role="dialog"/)
    assert.match(modal, /aria-modal="true"/)
    assert.match(modal, /previouslyFocusedElement/)
    assert.match(modal, /\.focus\(\)/)
    assert.match(modal, /aria-label="Close/)
    assert.match(modal, /event\.key === 'Tab'/)
    assert.match(modal, /querySelectorAll<HTMLElement>/)
  }

  assert.match(layout, /role="dialog"/)
  assert.match(layout, /aria-modal="true"/)
  assert.match(layout, /mobileProfileButton/)
  assert.match(layout, /drawerCloseButton/)
  assert.match(layout, /event\.key === 'Escape'/)
  assert.match(layout, /event\.key === 'Tab'/)
  assert.match(layout, /querySelectorAll<HTMLElement>/)
})
