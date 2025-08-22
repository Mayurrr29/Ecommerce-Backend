const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AfAtXfM4NKwMrcCqZEsWxd00zOyocZ7oJVr9wGMTCnhu1jXN8myKk2XlkfjDjhn_JQSqwAOLOC_HvoAG",
  client_secret: "EEpxBzwJgQhJltK9m4uNHJ_VKkUbMdb2d8E4T33TFeOQhs_x8eNEesNLVGZq-puoDQEeHFww3hlMfM9u",
});

module.exports = paypal;
