
const generator = require('generate-password');

function generateRandomPassword() {
    const password = generator.generate({
        length: 12,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true,
        strict: true
    });
    
    console.log('🔐 Generated Password:', password);
    return password;
}


console.log('🎯 Password Generator');
console.log('='.repeat(30));

for (let i = 1; i <= 3; i++) {
    console.log(`Password ${i}: ${generateRandomPassword()}`);
}

