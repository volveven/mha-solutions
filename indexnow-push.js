/**
 * IndexNow Push Script für mha-solutions.de
 * Sendet geänderte URLs direkt an die Indexierungs-API von Microsoft Bing / IndexNow.
 */
const https = require('https');

const API_KEY = "a89c45b73e1f4d9298c11e74f82d56a3";
const HOST = "mha-solutions.de";

const payload = JSON.stringify({
  host: HOST,
  key: API_KEY,
  keyLocation: `https://${HOST}/${API_KEY}.txt`,
  urlList: [
    `https://${HOST}/`,
    `https://${HOST}/generaluebernehmer-ergolding-landshut/`,
    `https://${HOST}/generaluebernehmer-bayern/`,
    `https://${HOST}/generaluebernehmer-nrw/`,
    `https://${HOST}/leistungen/schluesselfertig-bauen-generaluebernehmer/`,
    `https://${HOST}/llms.txt`,
    `https://${HOST}/llms-full.txt`
  ]
});

const options = {
  hostname: 'api.indexnow.org',
  port: 443,
  path: '/indexnow',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload)
  }
};

const req = https.request(options, (res) => {
  console.log(`[IndexNow] Status Code: ${res.statusCode}`);
  res.on('data', (d) => process.stdout.write(d));
});

req.on('error', (error) => {
  console.error(`[IndexNow Error]:`, error);
});

req.write(payload);
req.end();
