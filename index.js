const express = require('express')
require('dotenv').config();
const app = express()
const port = process.env.PORT || 3000; 

app.use(express.json());

const userRoutes = require('./routes/auth.routes');
app.use('/api/users', userRoutes);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
