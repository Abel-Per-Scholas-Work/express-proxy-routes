const axios = require("axios");

const jphClient = axios.create({
	baseURL: "https://jsonplaceholder.typicode.com",
});

module.exports = jphClient;
