import { KokoroTTS } from 'https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm';

let model;

function loadVoice() {
  model ??= KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'wasm' })
    .catch(error => { model = undefined; throw error; });
  return model;
}

self.addEventListener('message', async ({ data }) => {
  try {
    const voice = await loadVoice();
    if (!data.question) return;
    const audio = await voice.generate(data.question, { voice: 'bf_emma', speed: .98 });
    const wav = audio.toBlob();
    self.postMessage({ id: data.id, wav });
  } catch {
    self.postMessage({ id: data.id, error: true });
  }
});
