import { describe, expect, it } from 'vitest'
import { getJobDifference, type Job } from './jobsApi'

describe('getJobDifference', () => {
  const completedJob = {
    id: 1,
    name: 'Peça',
    volume: 1500,
    estimatedTime: 15.58,
    actualTime: 14.7,
    status: 'COMPLETED',
    createdAt: '2026-10-12T10:00:00Z',
    finishedAt: '2026-10-12T20:00:00Z',
    canceledAt: null,
    editedAt: null,
  } satisfies Job

  it('calcula a diferença apenas para concluídos', () => {
    expect(getJobDifference(completedJob)).toBe(-0.88)
  })

  it('retorna null para jobs que não estão concluídos', () => {
    expect(getJobDifference({ ...completedJob, status: 'IN_PROGRESS' })).toBeNull()
    expect(getJobDifference({ ...completedJob, actualTime: null })).toBeNull()
  })
})
