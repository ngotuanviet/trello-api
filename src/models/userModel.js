import Joi, { object } from 'joi'
import { ObjectId, ReturnDocument } from 'mongodb'
import { GET_DB } from '~/config/mongodb'

import { EMAIL_RULE, EMAIL_RULE_MESSAGE } from '~/utils/validators'

// Define tom 2 roles cho user, tuy việc mo rộng dự án nhự thể nào mà mọi người có thể thêm role tùy ý sao
//cho phù hợp sau.
const USER_ROLES = {
  CLIENT: 'client',
  ADMIN: 'admin'
}
const AUTH_PROVIDERS = {
  LOCAL: 'local',
  GOOGLE: 'google'
}

// Define Collection (name & schema)
const USER_COLLECTION_NAME = 'users'
const USER_COLLECTION_SCHEMA = Joi.object({
  email: Joi.string().required().pattern(EMAIL_RULE).message(EMAIL_RULE_MESSAGE), // unique
  password: Joi.string().allow(null).default(null),
  authProvider: Joi.string().valid(...Object.values(AUTH_PROVIDERS)).default(AUTH_PROVIDERS.LOCAL),
  googleId: Joi.string().allow(null).default(null),
  // username cat ra từ email sẽ có khả năng không unique bởi vì sẽ có những tên email trùng nhau nhưng từ
  // các nhà cung cắp khác nhau
  username: Joi.string().required().trim().strict(),
  displayName: Joi.string().required().trim().strict(),
  avatar: Joi.string().default(null),
  role: Joi.string().valid(...Object.values(USER_ROLES)).default(USER_ROLES.CLIENT),
  isActive: Joi.boolean().default(false),
  verifyToken: Joi.string().allow(null).default(null),
  createAt: Joi.date().timestamp('javascript').default(Date.now),
  updateAt: Joi.date().timestamp('javascript').default(null),
  _destroy: Joi.boolean().default(false)
})
const INVALID_UPDATE_FIELDS = ['_id', 'email', 'username', 'createAt']
const validateBeforeCreate = async (data) => {
  return await USER_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
}
const createNew = async (data) => {
  try {
    const validData = await validateBeforeCreate(data)
    const createdUser = await GET_DB().collection(USER_COLLECTION_NAME).insertOne(validData)
    return createdUser
  } catch (error) {
    throw new Error(error)
  }
}
const findOneById = async (userId) => {
  try {
    const result = await GET_DB().collection(USER_COLLECTION_NAME).findOne({ _id: new ObjectId(userId) })
    return result
  } catch (error) {
    throw new Error(error)
  }
}
const findOneByEmail = async (email) => {
  try {
    const result = await GET_DB().collection(USER_COLLECTION_NAME).findOne({ email: email })
    return result
  } catch (error) {
    throw new Error(error)
  }
}
const update = async (userId, updateData) => {
  try {
    Object.keys(updateData).forEach((fieldName) => {
      if (INVALID_UPDATE_FIELDS.includes(fieldName)) {
        delete updateData[fieldName]
      }
    })
    const result = await GET_DB().collection(USER_COLLECTION_NAME).findOneAndUpdate(
      { _id: new ObjectId(userId) },
      { $set: updateData },
      { returnDocument: 'after' }
    )
    return result
  } catch (error) {
    throw new Error(error)
  }
}
export const userModel = { findOneByEmail, createNew, findOneById, update, USER_ROLES, AUTH_PROVIDERS, USER_COLLECTION_NAME, USER_COLLECTION_SCHEMA }