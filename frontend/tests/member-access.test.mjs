import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { createServer } from 'vite'

let server
let AuthContext
let ProtectedRoute
let DivisionRoute
let MyDivision

before(async () => {
  server = await createServer({ server: { middlewareMode: true } })
  ;({ AuthContext } = await server.ssrLoadModule('/src/context/useAuth.js'))
  ;({ default: ProtectedRoute } = await server.ssrLoadModule('/src/components/ProtectedRoute.jsx'))
  ;({ default: DivisionRoute } = await server.ssrLoadModule('/src/components/DivisionRoute.jsx'))
  ;({ default: MyDivision } = await server.ssrLoadModule('/src/pages/MyDivision.jsx'))
})

after(async () => { await server?.close() })

const member = { name: 'Test Member', role: 'student', division: 'development', membershipStatus: 'approved' }
const admin = { name: 'Test Admin', role: 'admin', division: null, membershipStatus: 'approved' }
const h = React.createElement

function render(user, path) {
  return renderToString(h(AuthContext.Provider, { value: { user } },
    h(MemoryRouter, { initialEntries: [path] },
      h(Routes, null,
        h(Route, { element: h(ProtectedRoute) },
          h(Route, { path: '/events', element: h('p', null, 'Protected member content') }),
          h(Route, { path: '/my-division', element: h(MyDivision) }),
          h(Route, { element: h(DivisionRoute) },
            h(Route, { path: '/divisions/:slug', element: h('p', null, 'Protected division content') })
          )
        ),
        h(Route, { path: '/login', element: h('p', null, 'Sign in') })
      )
    )
  ))
}

test('anonymous visitors do not render protected content', () => {
  assert.doesNotMatch(render(null, '/events'), /Protected member content/)
})

for (const status of ['pending', 'declined', 'rejected']) {
  test(`${status} members see the access message instead of protected content`, () => {
    const html = render({ ...member, membershipStatus: status }, '/events')
    assert.match(html, /Member access pending/)
    assert.doesNotMatch(html, /Protected member content/)
  })
}

test('approved members without a division remain outside the member area', () => {
  const html = render({ ...member, division: null }, '/events')
  assert.match(html, /A division assignment is still required/)
  assert.doesNotMatch(html, /Protected member content/)
})

test('approved assigned members can enter the member area', () => {
  assert.match(render(member, '/events'), /Protected member content/)
})

test('members can open their assigned division', () => {
  assert.match(render(member, '/divisions/development'), /Protected division content/)
})

test('changing the URL cannot open another division', () => {
  const html = render(member, '/divisions/competitive?tab=teammates')
  assert.match(html, /You can only access your assigned division/)
  assert.doesNotMatch(html, /Protected division content/)
})

test('unknown division URLs keep the not-found message', () => {
  assert.match(render(member, '/divisions/unknown'), /Division not found/)
})

test('capacity-building aliases still permit the assigned division', () => {
  assert.match(render({ ...member, division: 'capacity-building' }, '/divisions/capacity-development'), /Protected division content/)
})

test('admins without an assigned division can browse division pages', () => {
  assert.match(render(admin, '/divisions/competitive'), /Protected division content/)
})

test('admins landing on My Division see all division choices', () => {
  const html = render(admin, '/my-division')
  assert.match(html, /Choose a division/)
  for (const slug of ['development', 'competitive', 'capacity-development']) {
    assert.match(html, new RegExp(`href="/divisions/${slug}"`))
  }
})

test('admins with an assigned division still see all division choices', () => {
  const html = render({ ...admin, division: 'development' }, '/my-division')
  assert.match(html, /Choose a division/)
  for (const slug of ['development', 'competitive', 'capacity-development']) {
    assert.match(html, new RegExp(`href="/divisions/${slug}"`))
  }
})

test('My Division still shows the assigned member division', () => {
  const html = render(member, '/my-division')
  assert.match(html, /About this division/)
  assert.doesNotMatch(html, /Choose a division/)
})
