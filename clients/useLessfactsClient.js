const axios = require("axios");

const useLessFactClient = axios.create({
	baseURL: "https://uselessfacts.jsph.pl",
});

module.exports = useLessFactClient;
