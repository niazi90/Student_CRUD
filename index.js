const express=require('express');
const app=express();
const router=require('./routes/routes');
const bodyparser=require('body-parser');
app.use(bodyparser.json());
app.use('/students',router);


app.listen(3000);