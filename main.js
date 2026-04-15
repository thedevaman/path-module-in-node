const http = require('http')
const path = require('path')
const fs = require('fs')
const server = http.createServer((req,res)=>{

    // const location = "/demo/first/1.mp3"
    // const result = path.extname(location) output => .mp3
    // const result = path.basename(location) output =>1.mp3
    // const result = path.dirname(location) output => demo/first
    //    const result = path.parse(location)  output => {
    //                                         "root": "/",
    //                                         "dir": "/demo/first",
    //                                         "base": "1.mp3",
    //                                         "ext": ".mp3",
    //                                         "name": "1"
    //                                         }
    // const result = path.resolve(location) output => D:\demo\first\1.mp3
     const root = __dirname  // output => D:\Node\path-node

// const location = `${root}/files/demo.txt`
// fs.writeFileSync(location, "Hello !")

// or

const location = path.join(root,"files","demo.txt")
fs.writeFileSync(location, "Hello !")
    res.end(location)
})

server.listen(8080)