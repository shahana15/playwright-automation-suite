require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const API_SCHEMA = {
  baseUrl: 'https://reqres.in/api',
  endpoints: [
    { method: 'GET', path: '/users', expectedStatus: 200 },
    { method: 'GET', path: '/users/2', expectedStatus: 200 },
    { method: 'GET', path: '/users/999', expectedStatus: 404 },
    { method: 'POST', path: '/users', expectedStatus: 201, body: { name: 'string', job: 'string' } },
    { method: 'PUT', path: '/users/2', expectedStatus: 200, body: { name: 'string', job: 'string' } },
    { method: 'DELETE', path: '/users/2', expectedStatus: 204 },
  ],
};

async function generateTests() {
  console.log('====================================================');
  console.log('   MCP TEST GENERATOR — Powered by Gemini AI');
  console.log('====================================================\n');

  console.log('🤖 Connecting to Gemini AI...');

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = `You are an expert QA automation engineer.

Given this API schema, generate complete Playwright test cases in JavaScript:

${JSON.stringify(API_SCHEMA, null, 2)}

Requirements:
- Use Playwright request context for API testing
- Include positive and negative tests for each endpoint
- Use header { 'x-api-key': process.env.REQRES_API_KEY } for auth
- Add require('dotenv').config() at the top
- Wrap all tests in describe block called "Gemini MCP Generated API Tests"
- Add a comment above each test explaining what it tests

Return ONLY the JavaScript code, no explanation, no markdown backticks.`;

  const result = await model.generateContent(prompt);
  const testCode = result.response.text();

  console.log('✨ Gemini generated the tests!\n');

  const cleanCode = testCode
    .replace(/```javascript\n?/g, '')
    .replace(/```js\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  const outputPath = path.join('tests', 'api', 'generated.api.spec.js');
  fs.writeFileSync(outputPath, cleanCode, 'utf8');

  console.log(`✅ Tests saved to: ${outputPath}`);
  console.log('\n🚀 Now run:');
  console.log(`   npx playwright test ${outputPath} --project=chromium\n`);
}

generateTests().catch(console.error);