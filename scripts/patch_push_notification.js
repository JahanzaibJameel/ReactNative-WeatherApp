const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'node_modules', 'react-native-push-notification', 'android', 'build.gradle');

function safeRead(p) {
  try {
    return fs.readFileSync(p, 'utf8');
  } catch (e) {
    console.warn('[patch_push_notification] file not found:', p);
    return null;
  }
}

function safeWrite(p, content) {
  try {
    fs.writeFileSync(p, content, 'utf8');
    console.log('[patch_push_notification] patched', p);
  } catch (e) {
    console.error('[patch_push_notification] failed to write', p, e);
  }
}

const content = safeRead(filePath);
if (!content) process.exit(0);
let updated = content;

// Replace jcenter() occurrences with explicit maven URL (jcenter is sunset)
updated = updated.replace(/jcenter\(\)/g, "maven { url 'https://jcenter.bintray.com/' }");

// Simplify: remove old support-lib variable definitions if present
updated = updated.replace(/def supportLibVersion[\s\S]*?\n/g, '');
updated = updated.replace(/def supportLibMajorVersion[\s\S]*?\n/g, '');
updated = updated.replace(/def appCompatLibName[\s\S]*?\n/g, '');

// Replace the dynamic appcompat implementation line with explicit AndroidX artifacts
updated = updated.replace(/implementation "\$appCompatLibName:\$supportLibVersion"/g, "implementation 'androidx.appcompat:appcompat:1.6.1'\n    implementation 'androidx.core:core:1.15.0'");

if (updated !== content) {
  safeWrite(filePath, updated);
} else {
  console.log('[patch_push_notification] no changes needed');
}
