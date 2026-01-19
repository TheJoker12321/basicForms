import express from 'express'


const app = express()
app.use(express.urlencoded({extended: true}))


app.post('/addTask', (req, res) => {

    console.log(req.body);
    
})

app.listen(3001, () => {

    console.log('server running on port http//localhost:3001');
    
})