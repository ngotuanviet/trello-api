import express from 'express'
import rateLimit from 'express-rate-limit'
import { aiController } from '~/controllers/aiController'
import { authMiddleware } from '~/middlewares/authMiddleware'
import { aiValidation } from '~/validations/aiValidation'

const Router = express.Router()

const aiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many AI requests, please try again later.' }
})

Router.route('/generate-board')
  .post(authMiddleware.isAuthorized, aiRateLimiter, aiValidation.generateBoard, aiController.generateBoard)

Router.route('/card-assistant')
  .post(authMiddleware.isAuthorized, aiRateLimiter, aiValidation.cardAssistant, aiController.cardAssistant)

export const aiRoute = Router
