// Made 9-6-25
const express = require("express");
const partials = require('express-partials');
const fs = require("fs");
const { Server } = require("socket.io");
const bodyParser = require('body-parser');
// -----------
const https = require("https")
const http = require('http');

const app = express();
const port = 3000;

const server = http.createServer(app);
//const server = https.createServer(options, app);
// ------------
const io = new Server(server);

// Sets apps options
app.set('view engine', 'ejs');
//app.engine('html', require('ejs').renderFile);
app.use('/', express.static(__dirname+'/views/pages'));
app.set('socketio', io);
app.use(partials())
// BodyParser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

// Getting into page redirects

app.get('/', (req, res) => {
    res.render("pages/bet")
});

app.get("/Dallas", (req, res) => {
    res.render("pages/login")
})

io.on("connection", (socket) => {
    console.log(socket.id)
})

// Just to run the server side
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
