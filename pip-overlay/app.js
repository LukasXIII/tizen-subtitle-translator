(function () {
  "use strict";
  var statusEl = document.getElementById("status");
  var startButton = document.getElementById("start");
  var stopButton = document.getElementById("stop");
  var translateButton = document.getElementById("translate");
  var originalEl = document.getElementById("original");
  var translatedEl = document.getElementById("translated");

  function setStatus(message) {
    statusEl.textContent = message;
  }

  function showError(prefix, error) {
    var detail = error && (error.name || error.message) ? (error.name || error.message) : String(error || "Neznáma chyba");
    setStatus(prefix + ": " + detail);
  }

  function translateDemo() {
    var sourceText = originalEl.textContent;
    if (!window.SubtitleTranslator) {
      setStatus("Prekladový modul sa nenačítal.");
      return;
    }
    translateButton.disabled = true;
    setStatus("Prekladám anglický text do slovenčiny…");
    window.SubtitleTranslator.translate(sourceText).then(function (translated) {
      translatedEl.textContent = translated;
      setStatus("Online preklad dokončený.");
    }).catch(function (error) {
      showError("Online preklad zlyhal", error);
    }).then(function () {
      translateButton.disabled = false;
    });
  }

  function getHdmiSource(callback) {
    if (!window.tizen || !tizen.systeminfo || !tizen.tvwindow) {
      setStatus("TVWindow API nie je v tomto prostredí dostupné.");
      return;
    }
    try {
      tizen.systeminfo.getPropertyValue("VIDEOSOURCE", function (info) {
        var sources = (info && info.connected) || [];
        var hdmi = sources.filter(function (source) {
          return source.type === "HDMI";
        });
        if (!hdmi.length) {
          setStatus("Samsung nevrátil žiadny dostupný HDMI zdroj.");
          return;
        }
        var selected = hdmi.filter(function (source) { return source.isConnected !== false; })[0] || hdmi[0];
        callback(selected);
      }, function (error) {
        showError("Nepodarilo sa načítať HDMI zdroje", error);
      });
    } catch (error) {
      showError("Chyba pri zisťovaní HDMI", error);
    }
  }

  function start() {
    setStatus("Vyhľadávam HDMI vstupy…");
    getHdmiSource(function (source) {
      setStatus("Prepínam TVWindow na HDMI " + (source.number || "") + "…");
      try {
        tizen.tvwindow.setSource(source, function () {
          setStatus("HDMI zdroj nastavený. Zobrazujem obraz za HTML vrstvou…");
          try {
            tizen.tvwindow.show(function () {
              setStatus("TVWindow je zobrazené. Skontroluj obraz a testovacie titulky.");
            }, function (error) {
              showError("Zobrazenie TVWindow zlyhalo", error);
            }, ["0px", "0px", "100%", "100%"], "MAIN", "BEHIND");
          } catch (error) {
            showError("TVWindow.show zlyhalo", error);
          }
        }, function (error) {
          showError("Nastavenie HDMI zdroja zlyhalo", error);
        }, "MAIN");
      } catch (error) {
        showError("TVWindow.setSource zlyhalo", error);
      }
    });
  }

  function stop() {
    if (!window.tizen || !tizen.tvwindow) return;
    try {
      tizen.tvwindow.hide(function () {
        setStatus("TVWindow skryté. Testovacia aplikácia zostáva otvorená.");
      }, function (error) {
        showError("Skrytie TVWindow zlyhalo", error);
      }, "MAIN");
    } catch (error) {
      showError("TVWindow.hide zlyhalo", error);
    }
  }

  translateButton.addEventListener("click", translateDemo);
  startButton.addEventListener("click", start);
  stopButton.addEventListener("click", stop);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
  });
  setStatus("Pripravené. Najprv môžeš otestovať online preklad.");
}());