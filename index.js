const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const { createServer } = require("http");
const { Server } = require("socket.io");
const { Telegraf } = require("telegraf");
const { message } = require("telegraf/filters");

const token = "8366557856:AAFlJhMhl6-d9jsole8aXlqujkY8wpJWzAA-aa";
const bot = new Telegraf(token);

const port = 2003;
const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});
app.use(cors());
app.use(bodyParser.json());

let responseBot = {
  status: false,
  error: null,
};
io.on("connection", (socket) => {
  console.log("Client connected");
  socket.emit("botStatus", responseBot);
});
bot.start((ctx) => ctx.reply("Selamat datang cuyy!"));
bot.hears("hi", async (ctx) => {
  const getdata = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=3fe8a998786f48d89e225618250808&q=ciputat&aqi=no`
  );
  const response = await getdata.json();
  const lokasi = response.location.name;
  const suhu = response.current.temp_c;
  const cuaca = response.current.condition.text;

  ctx.reply(
    `Informasi cuaca hari ini di ${lokasi}, diperkirakan ${cuaca}, dengan suhu ${suhu} C`
  );
});
(async () => {
  try {
    await bot.launch();
    responseBot.status = true;
    console.log(`bot running, token ${token}`);
  } catch (error) {
    console.log(error);
    responseBot.status = false;
    responseBot.error = error;
  }

  app.get("/status", (req, res) => {
    res.json(responseBot);
  });

  app.get("/", (req, res) => {
    res.send("bot telegram running");
  });

  httpServer.listen(port, () => {
    console.log(`bot sudah berjalan di port ${port}`);
  });
})();
