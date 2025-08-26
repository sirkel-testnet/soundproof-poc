const text = "Ghalz";
const hex = Buffer.from(text, 'utf8').toString('hex');
const number = BigInt('0x' + hex).toString();

console.log(`Text '${text}' as a number is: ${number}`);