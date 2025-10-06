const {tambah} = require(`./fungsi/pertambahan.js`); //require adalah untuk menambahkan kode lain dari file lain
const {kurang} = require(`./fungsi/pengurangan.js`);

tambah(2,3);
kurang(3,1);

var figlet = require("figlet");
var colors = require("colors");


figlet('Slebew!!', function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data.green.bgblue);
});

const cowsay = require("cowsay");
var colors = require("colors");

console.log(cowsay.say({
    text : "gelaa sih",
    e : "^^",
    T : "U "
}).rainbow);
