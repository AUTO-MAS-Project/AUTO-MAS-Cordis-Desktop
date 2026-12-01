'use strict'

const { readFileSync, realpathSync } = require('node:fs')
const { basename, dirname, join, win32 } = require('node:path')

// A newly selected folder may not exist until Runtime opens the database.
function physicalPath(path) {
  try { return realpathSync.native(path) }
  catch (error) {
    const parent = dirname(path)
    if (error.code !== 'ENOENT' || parent === path) throw error
    return join(physicalPath(parent), basename(path))
  }
}

function installedDataDirectory(programDir) {
  let settings
  try { settings = readFileSync(join(programDir, 'mas-data-directory.ini'), 'utf16le') }
  catch (error) { if (error.code === 'ENOENT') return; throw error }
  const path = /^\uFEFF?\[Runtime\]\r?\nDataDir=([^\r\n]+)\r?\n?$/u.exec(settings)?.[1]
  if (!path || !/^(?:[a-z]:[\\/]|\\\\[^\\/.?][^\\/]*\\[^\\/]+)/iu.test(path)) throw new Error('安装程序保存的数据目录无效，请重新运行安装程序。')
  const relative = win32.relative(physicalPath(programDir), physicalPath(path))
  if (!win32.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..\\')) {
    throw new Error('数据目录位于程序目录中，请重新运行安装程序并选择独立目录。')
  }
  return path
}

module.exports = { installedDataDirectory }
