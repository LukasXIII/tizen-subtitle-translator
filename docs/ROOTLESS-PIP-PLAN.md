# Root-free HDMI subtitle overlay prototype

## Goal

Test a Samsung Tizen Web App that displays the PS5 HDMI source through the public TVWindow API and renders translated HTML subtitles above that video.

Hard constraints:
- No root, jailbreak, system-file modifications, or privileged shell access.
- €0 recurring cost.
- Do not merge into `main` or deploy to the TV until the prototype is verified.
- Preserve the PS5 HDMI video path and HDR/VRR behavior; this is a test requirement, not an assumed capability.

## Public API route to test

Samsung documents that the TVWindow API can show a TV source, including HDMI, inside a Tizen application. The app can select an HDMI source using `tizen.systeminfo.getPropertyValue('VIDEOSOURCE', ...)` and `tizen.tvwindow.setSource(...)`.

Samsung also documents PiP overlays: HTML elements can be drawn above the TVWindow video when `tizen.tvwindow.show(..., 'MAIN', 'BEHIND')` is used. The documented full-screen example uses a 1920x1080 window rectangle.

References:
- https://developer.samsung.com/smarttv/develop/guides/pip-picture-in-picture/managing-pip-windows.html
- https://developer.samsung.com/smarttv/develop/guides/pip-picture-in-picture/showing-pip-overlays.html
- https://developer.samsung.com/smarttv/develop/api-references/tizen-web-device-api-references/tvwindow-api.html

## Important distinction

This is not a system-wide transparent overlay over the TV's normal HDMI input. The Tizen app itself must be foregrounded and host the HDMI TVWindow video, with HTML subtitles layered inside that app. Samsung explicitly says general overlay apps over another app are not supported, and screen capture is not supported in ordinary TV apps.

## Prototype sequence

1. Build a minimal test app with only the public `tv.window` privilege.
2. Enumerate connected video sources and select the PS5 HDMI input.
3. Display that source in the MAIN TVWindow at full-screen dimensions, positioned BEHIND HTML.
4. Render a fixed test subtitle over the video; verify alignment, transparency, remote-control behavior, and app stability.
5. Test PS5 output at the user's normal resolution/refresh/HDR settings. Record whether HDR, VRR, ALLM, HDCP, audio/eARC, and input latency are preserved. Do not assume they are.
6. Only after the display path passes, connect the existing phone/web translation prototype and LibreTranslate service.

## Stop conditions

Stop this route if the TV rejects the TVWindow source, requires non-public privileges, forces an unacceptable resolution/refresh/HDR downgrade, breaks HDCP/audio, or adds unacceptable latency. Do not work around these restrictions using root.
