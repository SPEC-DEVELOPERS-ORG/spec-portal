import test from 'node:test'
import assert from 'node:assert/strict'
import { demoShowcaseProjects } from './dashboardDemo.js'
import { filterShowcaseProjects, isValidProjectUrl } from './showcaseUtils.js'

test('showcase includes completed projects only and filters them by division', () => {
  const completed = filterShowcaseProjects(demoShowcaseProjects)
  assert.equal(completed.length, 3)
  assert.ok(completed.every((item) => item.status === 'Completed'))
  assert.deepEqual(filterShowcaseProjects(demoShowcaseProjects, 'competitive').map((item) => item.id), ['pr-6'])
  assert.deepEqual(filterShowcaseProjects(demoShowcaseProjects, 'capacity-development').map((item) => item.id), ['pr-7'])
  assert.equal(demoShowcaseProjects.length, 7)
  assert.ok(demoShowcaseProjects.some((item) => item.id === 'pr-2' && item.status === 'In Progress'))
  assert.ok(demoShowcaseProjects.some((item) => item.id === 'pr-4' && item.status === 'Concept'))
})

test('project links accept only absolute HTTP and HTTPS URLs', () => {
  assert.equal(isValidProjectUrl('https://github.com/spec-club/project'), true)
  assert.equal(isValidProjectUrl('http://example.org/project'), true)
  assert.equal(isValidProjectUrl('javascript:alert(1)'), false)
  assert.equal(isValidProjectUrl('/projects/one'), false)
  assert.equal(isValidProjectUrl('not a url'), false)
  assert.equal(isValidProjectUrl(null), false)
})
