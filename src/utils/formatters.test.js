import { pickUser, slugify } from './formatters'

describe('formatters utilities', () => {
  it('converts Vietnamese and special characters into URL slug', () => {
    expect(slugify('Kế hoạch Dự án Mới!')).toBe('ke-hoach-du-an-moi')
    expect(slugify('  Trello   Board -- 2026  ')).toBe('trello-board-2026')
    expect(slugify('')).toBe('')
    expect(slugify(null)).toBe('')
  })

  it('picks only safe public user fields and strips sensitive ones', () => {
    const rawUser = {
      _id: 'user-1',
      email: 'test@example.com',
      username: 'test',
      displayName: 'Test User',
      avatar: 'https://example.com/a.png',
      role: 'client',
      authProvider: 'google',
      isActive: true,
      password: 'hashed-password',
      verifyToken: 'secret-token',
      createAt: 1700000000000
    }

    expect(pickUser(rawUser)).toEqual({
      _id: 'user-1',
      email: 'test@example.com',
      username: 'test',
      displayName: 'Test User',
      avatar: 'https://example.com/a.png',
      role: 'client',
      authProvider: 'google',
      isActive: true,
      createAt: 1700000000000
    })
    expect(pickUser(null)).toEqual({})
  })
})
