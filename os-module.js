const os = require('os');

//crntUser
const user = os.userInfo();
console.log(user);

//sysUptime (in seconds)
console.log(`System uptime: ${os.uptime}`);

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
}

console.log(currentOS);