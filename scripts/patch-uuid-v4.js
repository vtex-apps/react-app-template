const fs = require('fs')
const path = require('path')

// uuid@11.1.1 fixes GHSA-w5hq-g745-h8pq but no longer exposes require('uuid/v4').
// request and @vtex/api still deep-import that path.
function patchUuidV4() {
  const uuidRoot = path.join(process.cwd(), 'node_modules', 'uuid')
  const pkgPath = path.join(uuidRoot, 'package.json')

  if (!fs.existsSync(pkgPath)) {
    return
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
  const cjsEntry = path.join(uuidRoot, 'dist', 'cjs', 'index.js')

  if (pkg.version !== '11.1.1' || !fs.existsSync(cjsEntry)) {
    return
  }

  fs.writeFileSync(
    path.join(uuidRoot, 'v4.cjs'),
    "module.exports = require('./dist/cjs/index.js').v4\n"
  )

  pkg.exports = pkg.exports || {}
  pkg.exports['./v4'] = {
    require: './v4.cjs',
    default: './v4.cjs',
  }

  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`)
}

patchUuidV4()
