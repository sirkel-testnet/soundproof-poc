// File: calculate_hash.js
const circomlibjs = require("circomlibjs");

async function main() {
    const poseidon = await circomlibjs.buildPoseidon();

    const secret = 306693893242;

    const hashResult = poseidon([secret]);

    console.log(poseidon.F.toObject(hashResult).toString());
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});