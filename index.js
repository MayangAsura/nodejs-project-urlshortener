require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { default: Url } = require('./models/Url');
const mongoose = require('mongoose')
const app = express();

// const Url = require('./models/Url.js')

// Basic Configuration
const port = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI
mongoose.connect(MONGO_URI)

app.use(cors());
app.use(bodyParser.urlencoded({extended: false}))
app.use(bodyParser.json())

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});
app.post('/api/shorturl', function(req, res) {
  if(/(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})(\.[a-zA-Z0-9]{2,})?/.test(req.body.original_url)){
    
  // if(/^(?:(?:https?|ftp):\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+[^\s]*$/i.test(req.body.original_url)){
    var short_url = ''
    for (let i = 0; i < 3; i++) {
        short_url += String.fromCharCode(97 + Math.floor(Math.random() * 26));
    }
    const data = new Url({
      original_url: req.body.original_url,
      short_url: short_url
    })
    data.save()
    
    // const url =  
    // console.log('url', url)
    // const url = Url.find({original_url: req.body.original_url})
    // const new_data = Url.findAndUpdate({_id: url._id, short_url: url._id.slice(-4)})

    res.json({ status: true, data : data });
    // (err, data) => {
    //   if(err) res.json({error: 'invalid url'})
    //     else {
      
    //     }
    // }

  }else{
    res.json({error: 'invalid url'})
  }

});
app.get('/api/shorturl/:short_url', function(req, res) {
  // const url = [{
  //   original_url: 'https://google.com',
  //   short_url: 1
  // }]

  const original_url = Url.findOne({short_url: req.params.short_url}).original_url
  res.redirect(original_url)
});


app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
