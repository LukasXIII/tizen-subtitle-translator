# PLATO PiP Probe (0.1.0)

This is an isolated proof-of-concept for the root-free path. It does not modify the existing translator, capture runner, OCR worker, or the main branch.

## What it tests

1. Reads connected video sources using the public Tizen SystemInfo API.
2. Selects the first connected HDMI source using the public TVWindow API.
3. Shows the HDMI source in a full-screen MAIN TV window positioned BEHIND the HTML page.
4. Displays a manually toggled sample subtitle over the HDMI video.

## Important limits

- This is not a system-wide overlay. The PLATO app must remain open.
- It does not capture pixels, run OCR, or translate live subtitles.
- It does not use root, shell commands, private libraries, mounts, or system-file changes.
- A successful API callback does not prove that the TV preserves HDR, 4K, 120 Hz, VRR, HDCP, ALLM, audio passthrough, or original gaming latency.
- Samsung's PiP overlay guide says PiP overlays are supported on Samsung TVs since 2016. The exact QE55QN85A firmware and HDMI source still need a real-device test. If the device rejects the API or restricts HDMI, stop; do not try root or private API workarounds.

## Test sequence on the TV

1. Create a Samsung TV certificate profile that includes this TV's DUID; Samsung requires signed WGT packages. Keep the author certificate and password safe for future updates.
2. Keep the PS5 connected to the same HDMI port and turn it on.
3. Build and sign this WGT with that certificate profile, then install it on the TV.
4. Select **Spustiť HDMI test**.
5. If the PS5 picture appears, select **Zobraziť titulok**.
6. Check whether the image is full-screen and whether the subtitle is drawn above it.
7. Check PS5 video information: resolution, HDR status, refresh rate, VRR and ALLM. Compare with the normal HDMI input before the test.
8. Test a game only after confirming the picture returns normally. Use **Skryť HDMI** or exit the app to restore the normal TV view.

## Expected outcome

The test is considered successful only if HDMI video and the HTML subtitle are both visible. HDR/4K/VRR and latency are separate acceptance tests; they must not be assumed from a successful PiP display.
