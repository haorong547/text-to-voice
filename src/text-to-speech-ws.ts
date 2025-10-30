import * as dotenv from 'dotenv';
import * as fs from 'node:fs';
import WebSocket from 'ws';

// Load the API key from the .env file
dotenv.config();
const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;

const voiceId = 'Xb7hH8MSUJpSbSDYk0k2';

// For use cases where latency is important, we recommend using the 'eleven_flash_v2_5' model.
const model = 'eleven_flash_v2_5';

const uri = `wss://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream-input?model_id=${model}`;
const websocket = new WebSocket(uri, {
  headers: { 'xi-api-key': `${ELEVENLABS_API_KEY}` },
});

// Create a directory for saving the audio
const outputDir = './output';

try {
  fs.accessSync(outputDir, fs.constants.R_OK | fs.constants.W_OK);
} catch (err) {
  fs.mkdirSync(outputDir);
}

// Create a write stream for saving the audio into mp3
const writeStream = fs.createWriteStream(outputDir + '/test.mp3', {
  flags: 'a',
});
