/**
 * 学习node API
 * @author tylerzzheng
 */

import { copyFile, constants } from 'node:fs/promises'

try {
  await copyFile('abc.txt', 'test/abc123.txt', constants.COPYFILE_EXCL)
  console.log('Copying file... SUCCESS!')
} catch (e) {
  console.error('The file could not be copied', e)
}
