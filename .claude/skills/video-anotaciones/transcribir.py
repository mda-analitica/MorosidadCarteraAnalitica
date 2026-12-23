# Uso: python transcribir.py voz.wav > palabras.json
# Devuelve [{p, t}] por frase, el formato que espera Anota.subtitulos.
import json, sys, soundfile as sf
from faster_whisper import WhisperModel
from scipy.signal import resample_poly
a, r = sf.read(sys.argv[1], dtype='float32', always_2d=True)
s, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(
    resample_poly(a.mean(1), 16000, r).astype('float32'), language='es', word_timestamps=True)
print(json.dumps([[{'p': w.word.strip(), 't': round(float(w.start), 2)} for w in x.words] for x in s], ensure_ascii=False))
