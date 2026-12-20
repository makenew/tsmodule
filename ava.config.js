export default () => {
  return {
    files: ['**/*.test.ts', '!package/**/*'],
    watchMode: {
      ignoreChanges: ['tmp/**/*'],
    },
    extensions: {
      ts: 'commonjs',
    },
    nodeArguments: ['--import=tsx'],
  }
}
