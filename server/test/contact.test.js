import assert from 'node:assert/strict'
import test from 'node:test'
import ContactMessage from '../models/ContactMessage.js'
import { createMessage } from '../controllers/contactController.js'
import validateContactMessage from '../utils/validateContactMessage.js'

const validPayload = {
  name: 'Ada Lovelace',
  email: 'ada@example.test',
  message: 'Hello from the contact form.',
  website: ''
}

test('accepts and normalizes a valid contact message', () => {
  const result = validateContactMessage({ ...validPayload, email: ' ADA@EXAMPLE.TEST ' })

  assert.equal(result.isValid, true)
  assert.deepEqual(result.data, {
    name: 'Ada Lovelace',
    email: 'ada@example.test',
    message: 'Hello from the contact form.'
  })
})

test('rejects missing fields, malformed email, long input, and unexpected fields', () => {
  assert.equal(validateContactMessage({ ...validPayload, name: '' }).isValid, false)
  assert.equal(validateContactMessage({ ...validPayload, email: '' }).isValid, false)
  assert.equal(validateContactMessage({ ...validPayload, email: 'not-an-email' }).isValid, false)
  assert.equal(validateContactMessage({ ...validPayload, message: '' }).isValid, false)
  assert.equal(validateContactMessage({ ...validPayload, message: 'a'.repeat(2001) }).isValid, false)
  assert.equal(validateContactMessage({ ...validPayload, role: 'admin' }).isValid, false)
})

test('identifies honeypot submissions without including the field in stored data', () => {
  const result = validateContactMessage({ ...validPayload, website: 'https://spam.invalid' })

  assert.equal(result.isValid, true)
  assert.equal(result.isSpam, true)
  assert.equal('website' in result.data, false)
})

test('creates a sanitized contact message through the model layer', async () => {
  const originalCreate = ContactMessage.create
  let storedMessage
  ContactMessage.create = async (data) => {
    storedMessage = data
    return data
  }

  const response = {
    statusCode: 200,
    status(code) {
      this.statusCode = code
      return this
    },
    json(body) {
      this.body = body
      return this
    }
  }

  try {
    await createMessage({ body: validPayload }, response)
    assert.equal(response.statusCode, 201)
    assert.equal(response.body.success, true)
    assert.deepEqual(storedMessage, {
      name: 'Ada Lovelace',
      email: 'ada@example.test',
      message: 'Hello from the contact form.'
    })
  } finally {
    ContactMessage.create = originalCreate
  }
})

test('defines indexes for message status and creation time', () => {
  const indexes = ContactMessage.schema.indexes().map(([fields]) => fields)

  assert.equal(indexes.some((fields) => fields.status === 1 && fields.createdAt === -1), true)
  assert.equal(indexes.some((fields) => fields.createdAt === -1), true)
})
