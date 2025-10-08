# Brain Tumor Detection (Simulated)

Static web demo that mimics an AI detector using filename matching.

## Credentials
- Email: `santhiya974@gmail.com`
- Password: `123456`

## How it works
If filename includes `tumor` (or equals `tumor.jpg/.png`) → Brain Tumor Detected.
If filename includes `normal` (or equals `normal.jpg/.png`) → No Brain Tumor Detected.
Others default to No Brain Tumor Detected.

## Run
Open `index.html` directly, or serve locally:

```bash
python -m      python -mhttp.server 8080
# visit http://localhost:8080
```

## Assets
Add images to `assets/`:
- `assets/tumor.jpg`
- `assets/normal.jpg`

This is a demo only; not medical advice.
