import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { blake3 } from '@noble/hashes/blake3.js'
import { bytesToHex } from '@noble/hashes/utils.js'

const ROOT = path.resolve(import.meta.dirname, '..')

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' }).trim()
}

const trackedFiles = git(['ls-files']).split('\n').filter(Boolean).sort()
const fileHashes = trackedFiles.map((rel) => {
  const buf = readFileSync(path.join(ROOT, rel))
  return { path: rel, blake3: bytesToHex(blake3(buf)) }
})

const canonicalManifest = {
  tenant_project: 'jeffrydev',
  git: {
    commit: git(['rev-parse', 'HEAD']),
    branch: git(['rev-parse', '--abbrev-ref', 'HEAD']),
    dirty: git(['status', '--porcelain']).length > 0,
  },
  node: process.version,
  files_count: fileHashes.length,
  files: fileHashes,
}

const canonicalBytes = Buffer.from(JSON.stringify(canonicalManifest))
const releaseId = bytesToHex(blake3(canonicalBytes))
const urn = `urn:jeffrydev:release:site_bundle:seal:interno:active:${releaseId.slice(0, 16)}`

const releaseRecord = {
  id: releaseId,
  urn,
  ...canonicalManifest,
}

mkdirSync(path.join(ROOT, 'releases'), { recursive: true })
const outPath = path.join(ROOT, 'releases', `${releaseId.slice(0, 16)}.json`)
writeFileSync(outPath, JSON.stringify(releaseRecord, null, 2) + '\n', 'utf8')

console.log(JSON.stringify({ id: releaseId, urn, outPath, files_count: fileHashes.length }, null, 2))
