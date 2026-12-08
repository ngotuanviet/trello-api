import { StatusCodes } from 'http-status-codes'
import { aiService } from '~/services/aiService'

const generateBoard = async (req, res, next) => {
  try {
    const userId = req.jwtDecoded._id
    const createdBoard = await aiService.generateBoard(userId, req.body)
    res.status(StatusCodes.CREATED).json(createdBoard)
  } catch (error) {
    next(error)
  }
}

const cardAssistant = async (req, res, next) => {
  try {
    const userId = req.jwtDecoded._id
    const result = await aiService.cardAssistant(userId, req.body)
    res.status(StatusCodes.OK).json(result)
  } catch (error) {
    next(error)
  }
}

export const aiController = {
  generateBoard,
  cardAssistant
}
