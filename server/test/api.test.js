import assert from 'node:assert/strict'
import { once } from 'node:events'
import http from 'node:http'
import test from 'node:test'
import app from '../app.js'

const server = http.createServer(app)
server.listen(0)
await once(server, 'listening')

const { port } = server.address()
const baseUrl = `http://127.0.0.1:${port}`

test.after(() => server.close())

test('rejects oversized contact request bodies and removed content CRUD routes', async () => {
  const oversizedResponse = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'a'.repeat(11000) })
  })
  const oversizedBody = await oversizedResponse.json()

  assert.equal(oversizedResponse.status, 413)
  assert.equal(oversizedBody.message, 'Request is too large.')

  const removedRouteResponse = await fetch(`${baseUrl}/api/projects`, { method: 'POST' })
  assert.equal(removedRouteResponse.status, 404)
})

test('rate limits repeated contact submissions', async () => {
  const honeypotPayload = {
    name: 'Automated Test',
    email: 'test@example.test',
    message: 'This request intentionally exercises the honeypot path.',
    website: 'https://spam.invalid'
  }

  const responses = await Promise.all(
    Array.from({ length: 5 }, () =>
      fetch(`${baseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(honeypotPayload)
      })
    )
  )

  assert.deepEqual(responses.map((response) => response.status), [201, 201, 201, 201, 201])

  const limitedResponse = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(honeypotPayload)
  })
  const limitedBody = await limitedResponse.json()

  assert.equal(limitedResponse.status, 429)
  assert.match(limitedBody.message, /Too many messages/)
})
