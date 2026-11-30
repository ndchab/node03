const nameArgIndex = process.argv.indexOf('--name')

let user = 'unknown user'
if(nameArgIndex !== -1) user = process.argv[nameArgIndex + 1]
else if(process.env.NAME) user = process.env.NAME
console.log(`Hello ${user}!`)