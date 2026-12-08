import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const manifestPath = fileURLToPath(new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url))
if (!fs.existsSync(manifestPath)) {
  console.error('Android manifest not found. Run npm run android:add to create the Android project first.')
  process.exit(1)
}

const manifest = fs.readFileSync(manifestPath, 'utf8')
const mainActivity = /(<activity\b(?=[^>]*\bandroid:name="[^"]*MainActivity")[^>]*>)([\s\S]*?)(<\/activity>)/m
const match = manifest.match(mainActivity)
if (!match) {
  console.error(`MainActivity was not found in ${manifestPath}`)
  process.exit(1)
}

if (match[2].includes('android:host="oauth-callback"')) {
  console.log('Android sign-in deep link is already configured.')
  process.exit(0)
}

const intentFilter = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="com.metrodental.app" android:host="oauth-callback" />
            </intent-filter>`
const updated = manifest.replace(mainActivity, `${match[1]}${match[2]}${intentFilter}${match[3]}`)
fs.writeFileSync(manifestPath, updated)
console.log('Configured Android to open Clerk sign-in callbacks in Metro Dental.')
