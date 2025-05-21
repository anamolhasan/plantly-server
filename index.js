const express = require('express');
const cors = require('cors')

const app = express()
const port = process.env.PORT || 3000


// middleware
app.use(cors())
app.use(express.json())



// simple route
app.get('/', (req, res)=> {
    res.send('server is running')
})


// listen
app.listen(port,()=>{
    console.log(`✅ Plantly server is running at http://localhost:${port}`)
})