import { OAuth2Client } from 'google-auth-library'
import { userService } from './userService'
import { userModel } from '~/models/userModel'
import { JwtProvider } from '~/providers/JwtProvider'

jest.mock('uuid', () => ({
  v4: jest.fn(() => 'mock-verify-token')
}))

jest.mock('~/config/environment', () => ({
  env: {
    GOOGLE_CLIENT_ID: 'test-google-client-id',
    ACCESS_SECRET_SIGNATURE: 'test-access-secret',
    ACCESS_TOKEN_LIFE: '1h',
    REFRESH_SECRET_SIGNATURE: 'test-refresh-secret',
    REFRESH_TOKEN_LIFE: '14d'
  }
}))

jest.mock('~/models/userModel', () => ({
  userModel: {
    AUTH_PROVIDERS: { LOCAL: 'local', GOOGLE: 'google' },
    findOneByEmail: jest.fn(),
    findOneById: jest.fn(),
    createNew: jest.fn(),
    update: jest.fn()
  }
}))

jest.mock('~/providers/JwtProvider', () => ({
  JwtProvider: {
    generateToken: jest.fn(),
    verifyToken: jest.fn()
  }
}))

jest.mock('~/providers/ResendProvider', () => ({
  ResendProvider: { sendEmail: jest.fn() }
}))

jest.mock('~/providers/CloudinaryProvider', () => ({
  CloudinaryProvider: { streamUpload: jest.fn() }
}))

describe('userService', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    JwtProvider.generateToken
      .mockResolvedValueOnce('mock-access-token')
      .mockResolvedValueOnce('mock-refresh-token')
  })

  it('creates a new Google user when email does not exist', async () => {
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValueOnce({
      getPayload: () => ({
        email: 'newuser@gmail.com',
        name: 'New User',
        picture: 'https://lh3.googleusercontent.com/avatar.png',
        sub: 'google-sub-123',
        email_verified: true
      })
    })

    userModel.findOneByEmail.mockResolvedValueOnce(null)
    userModel.createNew.mockResolvedValueOnce({ insertedId: 'user-obj-id' })
    userModel.findOneById.mockResolvedValueOnce({
      _id: 'user-obj-id',
      email: 'newuser@gmail.com',
      username: 'newuser',
      displayName: 'New User',
      avatar: 'https://lh3.googleusercontent.com/avatar.png',
      role: 'client',
      authProvider: 'google',
      isActive: true,
      password: null
    })

    const result = await userService.googleLogin('valid-google-token')

    expect(userModel.createNew).toHaveBeenCalledWith(expect.objectContaining({
      email: 'newuser@gmail.com',
      password: null,
      authProvider: 'google',
      googleId: 'google-sub-123',
      isActive: true
    }))
    expect(result).toMatchObject({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      email: 'newuser@gmail.com',
      authProvider: 'google'
    })
    expect(result.password).toBeUndefined()
  })

  it('links existing account on Google login and activates it', async () => {
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValueOnce({
      getPayload: () => ({
        email: 'existing@gmail.com',
        name: 'Existing User',
        picture: 'https://lh3.googleusercontent.com/pic.png',
        sub: 'google-sub-456',
        email_verified: true
      })
    })

    userModel.findOneByEmail.mockResolvedValueOnce({
      _id: 'existing-id',
      email: 'existing@gmail.com',
      avatar: null,
      isActive: false
    })
    userModel.update.mockResolvedValueOnce({
      _id: 'existing-id',
      email: 'existing@gmail.com',
      avatar: 'https://lh3.googleusercontent.com/pic.png',
      role: 'client',
      authProvider: 'local',
      isActive: true
    })

    const result = await userService.googleLogin('valid-google-token')

    expect(userModel.update).toHaveBeenCalledWith('existing-id', expect.objectContaining({
      googleId: 'google-sub-456',
      isActive: true,
      verifyToken: null,
      avatar: 'https://lh3.googleusercontent.com/pic.png'
    }))
    expect(result.accessToken).toBe('mock-access-token')
  })

  it('throws 401 when Google email is not verified', async () => {
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockResolvedValueOnce({
      getPayload: () => ({
        email: 'unverified@gmail.com',
        email_verified: false
      })
    })

    await expect(userService.googleLogin('token')).rejects.toMatchObject({
      statusCode: 401
    })
  })

  it('rejects password login for Google-only accounts', async () => {
    userModel.findOneByEmail.mockResolvedValueOnce({
      _id: 'google-user-id',
      email: 'guser@gmail.com',
      password: null,
      isActive: true
    })

    await expect(
      userService.login({ email: 'guser@gmail.com', password: 'Password123' })
    ).rejects.toMatchObject({
      statusCode: 406,
      message: 'This account uses Google Sign-In. Please continue with Google.'
    })
  })
})
