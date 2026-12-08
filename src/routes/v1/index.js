import express from 'express'
import { StatusCodes } from 'http-status-codes'
import { boardRoute } from './boardRoute.js'
import columnRoute from './columnRoute.js'
import cardRoute from './cardRoute.js'
import userRoute from './userRoute.js'
import invitationRoute from './invitationRoute.js'
import { aiRoute } from './aiRoute.js'

const Router = express.Router()
Router.get('/status', (req, res) => {
  res.status(StatusCodes.OK).send({
    message: 'APIs V1 are ready to use'
  })
})
Router.use('/boards', boardRoute)
Router.use('/columns', columnRoute)
Router.use('/cards', cardRoute)
Router.use('/users', userRoute)
Router.use('/invitations', invitationRoute)
Router.use('/ai', aiRoute)
export const APIs_V1 = Router