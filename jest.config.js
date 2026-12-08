module.exports = {
  testEnvironment: 'node',
  clearMocks: true,
  transform: {
    '^.+\\.js$': 'babel-jest'
  },
  transformIgnorePatterns: ['node_modules[/\\\\](?!uuid[/\\\\])'],
  testPathIgnorePatterns: ['/node_modules/', '/build/']
}
