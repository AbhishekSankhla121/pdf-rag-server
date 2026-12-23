export  function buildContext(point) {
    return point.map((chunk)=>{
       const {text,filePath,page} =chunk.payload
       return `File: ${filePath} - page ${page} - ${text}`
    }).join("\n\n")
}