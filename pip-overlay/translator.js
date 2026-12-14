(function () {
  "use strict";

  // Public LibreTranslate demo endpoint for initial testing only.
  // It can be rate-limited, changed, or unavailable; do not treat it as production infrastructure.
  var API_URL = "https://translate.argosopentech.com/translate";

  function translate(text) {
    if (!text || !String(text).trim()) {
      return Promise.reject(new Error("Nie je zadaný text na preklad."));
    }

    return fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        q: String(text),
        source: "en",
        target: "sk",
        format: "text"
      })
    }).then(function (response) {
      if (!response.ok) {
        throw new Error("Prekladový server odpovedal HTTP " + response.status + ".");
      }
      return response.json();
    }).then(function (data) {
      if (!data || typeof data.translatedText !== "string" || !data.translatedText.trim()) {
        throw new Error("Server nevrátil platný preklad.");
      }
      return data.translatedText;
    });
  }

  window.SubtitleTranslator = { translate: translate };
}());