
import { KokoroTTS } from 'kokoro-js';

let engine = null;

self.onmessage = async (event) => {
  const { type, text, voice, speed } = event.data;

  try {
    if (type === 'load') {
      self.postMessage({ type: 'status', message: 'Loading AI engine…' });

      engine = await KokoroTTS.from_pretrained(
        'onnx-community/Kokoro-82M-v1.0-ONNX',
        {
          dtype: 'q8',
          device: 'wasm',
          progress_callback: (progress) => {
            self.postMessage({
              type: 'progress',
              progress
            });
          }
        }
      );

      self.postMessage({ type: 'ready' });
    }

    if (type === 'generate') {
      if (!engine) throw new Error('AI engine is not loaded.');

      const result = await engine.generate(text, {
        voice,
        speed
      });

      const samples = result.audio instanceof Float32Array
        ? result.audio
        : new Float32Array(result.audio);

      self.postMessage(
        {
          type: 'audio',
          samples,
          sampleRate: result.sampling_rate
        },
        [samples.buffer]
      );
    }
  } catch (error) {
    self.postMessage({
      type: 'error',
      message: error?.message || String(error)
    });
  }
};
