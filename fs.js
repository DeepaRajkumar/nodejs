// fs - has two type callback and promise
// all the language has emmbedded lang like inside the html pass dynamic value.
// ssr - server side rendering. server will send the html page from server
// before passing the html page . resolve the dynanmic using below methods.
// get object and read the file and replace the key with values. 
const {readFile,writeFile} = require('node:fs/promises')
const {resolve} = require('node:path'); 
async function logFile(){
  const filepath = resolve('./input.html') 
  let content = await readFile(filepath,{encoding:'utf8'}); 
//   console.log(content);  
  const data={name:"deepa",
    company:"Setlmint"
  } 
  for(let [key,value] of Object.entries(data)){
    console.log(key,value) 
    content = content.toString().replace(`{{${key}}}`,value)
  } 
  console.log(content) 
  await writeFile(resolve("./output.txt"),content)
}
logFile() 
