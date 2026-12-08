jest.mock('@google/genai', () => ({
  Type: {
    OBJECT: 'OBJECT',
    STRING: 'STRING',
    ARRAY: 'ARRAY'
  }
}))

jest.mock('~/providers/GeminiProvider', () => ({
  GeminiProvider: {
    generateText: jest.fn(),
    generateStructuredJSON: jest.fn()
  }
}))

jest.mock('~/models/boardModel', () => ({
  boardModel: {
    createNew: jest.fn(),
    findOneById: jest.fn(),
    pushColumnOrderIds: jest.fn(),
    getDetails: jest.fn()
  }
}))

jest.mock('~/models/columnModel', () => ({
  columnModel: {
    createNew: jest.fn(),
    pushCardOrderIds: jest.fn()
  }
}))

jest.mock('~/models/cardModel', () => ({
  cardModel: {
    createNew: jest.fn(),
    findOneById: jest.fn()
  }
}))

import { aiService } from './aiService'
import { GeminiProvider } from '~/providers/GeminiProvider'
import { boardModel } from '~/models/boardModel'
import { columnModel } from '~/models/columnModel'
import { cardModel } from '~/models/cardModel'

describe('aiService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('generates board, columns, and cards from Gemini structured JSON', async () => {
    GeminiProvider.generateStructuredJSON.mockResolvedValueOnce({
      title: 'A'.repeat(70),
      description: 'AI generated board plan for launch',
      columns: [
        {
          title: 'To Do',
          cards: [
            { title: 'Setup repo', description: 'Initialize git and CI' },
            { title: 'Design schema', description: '' }
          ]
        }
      ]
    })

    boardModel.createNew.mockResolvedValueOnce({ insertedId: 'board-1' })
    columnModel.createNew.mockResolvedValueOnce({ insertedId: 'col-1' })
    cardModel.createNew
      .mockResolvedValueOnce({ insertedId: 'card-1' })
      .mockResolvedValueOnce({ insertedId: 'card-2' })
    boardModel.findOneById.mockResolvedValueOnce({ _id: 'board-1', title: 'A'.repeat(50) })

    const board = await aiService.generateBoard('user-1', {
      prompt: 'Launch an app in 2 weeks',
      type: 'private'
    })

    expect(boardModel.createNew).toHaveBeenCalledWith('user-1', expect.objectContaining({
      title: 'A'.repeat(50),
      type: 'private'
    }))
    expect(columnModel.createNew).toHaveBeenCalledWith({ boardId: 'board-1', title: 'To Do' })
    expect(boardModel.pushColumnOrderIds).toHaveBeenCalledWith({ _id: 'col-1', boardId: 'board-1' })
    expect(cardModel.createNew).toHaveBeenNthCalledWith(1, {
      boardId: 'board-1',
      columnId: 'col-1',
      title: 'Setup repo',
      description: 'Initialize git and CI'
    })
    expect(cardModel.createNew).toHaveBeenNthCalledWith(2, {
      boardId: 'board-1',
      columnId: 'col-1',
      title: 'Design schema'
    })
    expect(columnModel.pushCardOrderIds).toHaveBeenCalledTimes(2)
    expect(board).toEqual({ _id: 'board-1', title: 'A'.repeat(50) })
  })

  it('returns friendly message when summarizing a card with no comments', async () => {
    cardModel.findOneById.mockResolvedValueOnce({
      _id: 'card-1',
      boardId: 'board-1',
      title: 'Task 1',
      comments: []
    })
    boardModel.getDetails.mockResolvedValueOnce({ _id: 'board-1', title: 'Board 1' })

    const res = await aiService.cardAssistant('user-1', {
      cardId: 'card-1',
      action: 'summarize_comments'
    })

    expect(GeminiProvider.generateText).not.toHaveBeenCalled()
    expect(res).toEqual({
      action: 'summarize_comments',
      result: 'This card has no comments to summarize yet.'
    })
  })

  it('calls GeminiProvider.generateText for improve_description', async () => {
    cardModel.findOneById.mockResolvedValueOnce({
      _id: 'card-1',
      boardId: 'board-1',
      title: 'Fix login redirect',
      description: 'Fix blank page'
    })
    boardModel.getDetails.mockResolvedValueOnce({ _id: 'board-1', title: 'Main Board' })
    GeminiProvider.generateText.mockResolvedValueOnce('  **Goal**: Fix redirect  ')

    const res = await aiService.cardAssistant('user-1', {
      cardId: 'card-1',
      action: 'improve_description'
    })

    expect(GeminiProvider.generateText).toHaveBeenCalledTimes(1)
    expect(res).toEqual({
      action: 'improve_description',
      result: '**Goal**: Fix redirect'
    })
  })

  it('throws 404 when card is not found', async () => {
    cardModel.findOneById.mockResolvedValueOnce(null)

    await expect(
      aiService.cardAssistant('user-1', {
        cardId: '507f1f77bcf86cd799439011',
        action: 'improve_description'
      })
    ).rejects.toMatchObject({ statusCode: 404 })
  })
})
