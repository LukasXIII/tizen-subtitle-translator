# Translation

The runner sends cleaned English subtitle text to a configured translation endpoint.
The Slovak development branch is designed for **LibreTranslate-compatible APIs** and does not use a paid cloud fallback.

## 1. LibreTranslate API

Set the endpoint in `/opt/usr/subtitle-ocr/config.json`:

```json
"translate": {
  "source": "EN",
  "target": "SK",
  "endpoint": "https://YOUR-LIBRETRANSLATE-HOST/translate"
}
```

The runner sends a JSON POST request with `q`, `source`, `target`, and `format` fields. It accepts LibreTranslate's `translatedText` response. For backward compatibility, it also accepts the repository's older local server response field `tr`.

Example request:

```http
POST /translate
Content-Type: application/json

{ "q": "Aunt May: Okay, love you.", "source": "en", "target": "sk", "format": "text" }
```

Expected LibreTranslate response:

```json
{ "translatedText": "Teta May: Dobre, ľúbim ťa." }
```

If the selected instance requires an API key, it must be configured securely; never commit keys to this repository. A public web translation page is not proof that its API is available without a key or rate limits.

## 2. Zero-cost requirement and hosting

- The application code does not call DeepL and has no paid-service fallback.
- A public LibreTranslate instance may impose API keys, rate limits, usage restrictions, or change availability.
- For predictable zero-cost use, run LibreTranslate on a computer you own on the same LAN as the TV. This still requires a computer to remain switched on while translating.
- The phone's browser-only test validates translation quality, not API reachability or sustained live performance.

## 3. Existing Argos server compatibility

The repository's `servers/translate-server.py` uses Argos Translate and returns `{"tr":"..."}`. The runner retains support for that response shape, so the existing local Argos path is not broken by the LibreTranslate API integration.

## 4. Error handling

There is deliberately no silent fallback to DeepL or another paid service. If the endpoint is empty, unreachable, rejects the request, or returns an invalid response, the runner records a translation error instead of making a paid request.

## 5. Performance test

Measure the actual endpoint from the same network that will host the runner. Record:
- API response time for a short subtitle;
- API response time for a longer, multi-sentence subtitle;
- repeated requests and rate-limit behaviour;
- translation quality for game dialogue and speaker names.

Do not treat website response speed as API latency. End-to-end live latency also includes HDMI capture, OCR, and overlay rendering.
