const { execSync } = require('child_process')

const result = execSync(
  `"${process.execPath}" "${require('path').join(require('os').homedir(), 'npm-global', 'node_modules', 'localtunnel', 'bin', 'lt.js')}" --port 5175 --local-host 127.0.0.1`,
  { encoding: 'utf8', timeout: 15000 }
)
console.log(result)
