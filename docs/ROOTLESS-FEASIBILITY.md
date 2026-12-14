# Root-free architecture feasibility

Status: research only; no TV deployment and no merge to main.

## Hard constraints
- No root access, no Vetro/root workaround.
- €0 recurring cost.
- Target: Samsung QE55QN85AATXXH (Tizen).
- PS5 HDMI picture must remain intact, with HDR/VRR behavior not degraded.
- Goal: translated EN→SK subtitles rendered over the PS5 picture.

## Findings from Samsung's public documentation
1. The TVWindow API can display a TV source, including an HDMI input, in a PiP window. The HDMI source is selected through SystemInfo VIDEOSOURCE and TVWindow.setSource().
2. Samsung's PiP overlay guide describes HTML elements layered over a PiP window, but its supported-device label is HTV Signage. This is not evidence that the feature is supported on consumer Smart TVs such as the target QN85A.
3. Samsung's Smart TV FAQ says overlay applications running over another application are not supported, and screen capture is not supported in Samsung TV applications.
4. Therefore, a normal Tizen app cannot currently be assumed to capture PS5 HDMI frames or draw a system-wide subtitle layer over the external HDMI picture.

## Decision
Do not port the old root-dependent capture/overlay implementation into a Tizen WGT. Do not promise that PiP overlay works on the target consumer TV. Keep translation-engine work separate from the unresolved HDMI display path.

## Next validation
- First, test whether the target TV exposes the public TVWindow API and can display its connected PS5 HDMI source inside a test application.
- Treat this only as an HDMI/PiP compatibility test, not proof that HTML overlays are supported.
- If the consumer TV rejects the overlay behavior, the strict combination of no-root + €0 + native subtitles over PS5 HDMI may not be achievable on this TV using public Tizen APIs. Reassess requirements before building further.
 
## Official references
- https://developer.samsung.com/smarttv/develop/guides/pip-picture-in-picture/managing-pip-windows.html
- https://developer.samsung.com/smarttv/develop/guides/pip-picture-in-picture/showing-pip-overlays.html
- https://developer.samsung.com/smarttv/develop/faq/other-features.html
- https://developer.samsung.com/smarttv/develop/api-references/tizen-web-device-api-references/tvwindow-api.html
- https://developer.samsung.com/smarttv/develop/api-references/tizen-web-device-api-references/systeminfo-api.html
