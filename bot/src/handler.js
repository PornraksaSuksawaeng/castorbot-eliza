const axios = require('axios');
const { backendUrl } = require('./config');

module.exports = async function fetchResponse(userMessage) {
    // const res = await axios.post(`${backendUrl}/chat`, {
    //     message: userMessage,
    // });
    // return res.data.response;
    return `Echo: ${userMessage}`; // Temporary echo response for testing
};