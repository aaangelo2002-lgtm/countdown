const start = Number(process.argv[2]);
if (!Number.isInteger(start) || start < 0) throw new Error("Usage: node countdown.js <whole number>");
(async () => {
    for (let n = start; n >= 0; n--) { console.log(n); if (n > 0) await new Promise(resolve => setTimeout(resolve, 500)); }
})();   