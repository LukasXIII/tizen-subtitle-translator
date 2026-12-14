# PLATO PiP Probe (0.1.1)

Isolated proof-of-concept for a root-free Samsung Tizen TVWindow test. It does not modify the existing translator, capture runner, OCR worker, or the main branch.

## Safety design

- Uses only public Tizen TVWindow and SystemInfo APIs.
- Does not use root, shell commands, private libraries, mounts, network access, or system-file changes.
- Requests only the `tv.window` privilege.
- Does not declare broad network access.
- Requires a connected HDMI input to be selected explicitly.
- Reads the current MAIN source before changing it. If that read fails, it refuses to switch.
- Provides a restore action that hides the test window and attempts to restore the saved source.
- Attempts restoration when the app is hidden, page-hidden, or the Back key is pressed.
- Restoration is best-effort: if the TV API or app lifecycle prevents it, switch back to the original input with the Samsung remote.

## What it tests

1. Reads connected video sources using the public Tizen SystemInfo API.
2. Lets the user choose the exact HDMI input.
3. Saves the current MAIN source using `tizen.tvwindow.getSource('MAIN')`.
4. Sets the selected HDMI source and requests a full-screen MAIN window behind the HTML page.
5. Displays a manually toggled sample subtitle.

## Important limits

- This is not a system-wide overlay. The PLATO app must remain open.
- It does not capture pixels, run OCR, or translate live subtitles.
- Samsung's public overlay guide currently lists HTV Signage as the supported device class for PiP overlays. Support on consumer QE55QN85A is therefore unconfirmed and must be treated as an experimental compatibility test.
- A successful API callback does not prove that the TV preserves HDR, 4K, 120 Hz, VRR, HDCP, ALLM, audio passthrough, or original gaming latency.
- If the device rejects the API or restricts HDMI, stop; do not try root or private API workarounds.

## Test sequence on the TV

1. Build and sign this WGT with a Samsung TV certificate profile that includes the TV's DUID.
2. Keep the PS5 connected to the intended HDMI port and turn it on.
3. Install the test WGT.
4. Confirm the TV's current picture/source before starting.
5. Select the exact PS5 HDMI input and start the test.
6. If the picture appears, show the sample subtitle.
7. Press **Obnoviť pôvodný obraz** or Back to stop and restore the saved source.
8. If restoration fails, use the Samsung remote to select the original input manually.
9. Only after basic image restoration works, separately test resolution, HDR, refresh rate, VRR, ALLM, audio and latency.

## Acceptance criteria

The test passes only if HDMI video and HTML subtitle are both visible, and the original source can be restored. HDR/4K/VRR and latency are separate acceptance tests; they must not be assumed from a successful PiP display.
