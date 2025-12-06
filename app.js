const path = require("path");
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const axios= require ("axios");
const { resolveSoa } = require("dns/promises");
const PORT = 3000;
const apiKey = "ac8270eaed8f96195a721dd0d41f26f7";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "public")));

app.post("/", async (req, res) => {
  let { city } = req.body;
  console.log(city);
  try{
    const response = await axios (apiUrl + city + `&appid=${apiKey}`);
    console.log(response);
    res.send(response.data);
  }catch(err){
      res.status(404).send({message:" City not found"});
  }

     
});

app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT);
}) 