// Tells the Android app which website to open:   npm run cap:url -- https://your-site.vercel.app
import fs from 'node:fs'

const url = (process.argv[2] || '').replace(/\/+$/, '')
if (!/^https:\/\/[^\s/]+$/.test(url)) {
  console.error('Usage: npm run cap:url -- https://your-site.vercel.app   (https only, no path)')
  process.exit(1)
}
const file = new URL('../capacitor.config.json', import.meta.url)
const config = JSON.parse(fs.readFileSync(file, 'utf8'))
config.server.url = url
fs.writeFileSync(file, JSON.stringify(config, null, 2) + '\n')
console.log(`Android app will open ${url}`)
