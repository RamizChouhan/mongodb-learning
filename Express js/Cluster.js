const os = require("os");
const cluster = require("cluster");

const totalCpus = os.cpus().length;
console.log(totalCpus);