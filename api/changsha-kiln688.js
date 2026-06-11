// netlify/functions/counter.js
let sessionCount = 0;
exports.handler = async function(event, context) {
  const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
  if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
  const BASE = parseInt(process.env.VISITOR_BASE || '0');
  if (event.httpMethod === 'POST') sessionCount++;
  return { statusCode: 200, headers, body: JSON.stringify({ count: BASE + sessionCount }) };
};
