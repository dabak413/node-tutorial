const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json())
app.use(express.urlencoded({extended : true}))

app.get('/', (req,res)=>{
    res.send('hello world')
})

app.post('/', (req,res)=> {
    console.log(req.body)
    res.send('data is being updated')
})

app.listen(PORT, ()=>{
    console.log('server is listening...')
})