import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pageWindow } from './pagination.ts'

test('mostra a primeira, a última e as vizinhas da atual, com salto entre elas', () => {
  assert.deepEqual(pageWindow(1, 1), [1])
  assert.deepEqual(pageWindow(1, 2), [1, 2])
  assert.deepEqual(pageWindow(1, 9), [1, 2, 0, 9])
  assert.deepEqual(pageWindow(5, 9), [1, 0, 4, 5, 6, 0, 9])
  assert.deepEqual(pageWindow(3, 9), [1, 2, 3, 4, 0, 9])
  assert.deepEqual(pageWindow(9, 9), [1, 0, 8, 9])
})
