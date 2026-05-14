var express = require('express');
var expressLayouts = require('express-ejs-layouts')
var indexRouter = require("./routes/index.js");

var app = express();

app.use(expressLayouts)


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public') );
app.use("/css",express.static(__dirname + 'public/css'))
app.set('views','views');
app.set("view engine", 'ejs');
app.set("layout","layouts/full-width")

app.use('/', indexRouter);



app.get('/about', (req,res) => {
    res.render('about')
});

app.listen(3000, () => {
    console.log(`Express is running on port 3000`);
});