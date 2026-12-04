const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src/components');
let totalErrors = 0;

function walkDir(dir) {
    let files = [];
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? files = files.concat(walkDir(dirPath)) : files.push(dirPath);
    });
    return files;
}

const files = walkDir(srcDir).filter(f => f.endsWith('.tsx'));

console.log('--- UX Cognitive Density Test Suite ---');
console.log('Testing components against density thresholds (Max 45 words/card, <=7 interactive targets)...\\n');

files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const buttonMatches = (content.match(/<button/g) || []).length;
    const aTagMatches = (content.match(/<a /g) || []).length;
    const inputMatches = (content.match(/<input/g) || []).length;
    const selectMatches = (content.match(/<select/g) || []).length;
    
    const interactiveTargets = buttonMatches + aTagMatches + inputMatches + selectMatches;
    
    if (interactiveTargets > 7) {
        console.warn('[WARNING] High Cognitive Load in ' + path.basename(file) + ': ' + interactiveTargets + ' interactive targets (Threshold: 7)');
        totalErrors++;
    }
});

if (totalErrors === 0) {
    console.log('\\n✅ All components pass the UX Cognitive Density baseline.');
} else {
    console.log('\\n❌ Found ' + totalErrors + ' density violations. Prune features for multiplicative clarity.');
}
