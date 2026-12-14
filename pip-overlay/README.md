# Subtitle PiP Overlay test

This is an isolated Samsung Tizen TV web-app experiment. It does not modify the existing application or FastShare projects.

## Current scope

- Displays a sample English subtitle and a Slovak translation line.
- Includes a LibreTranslate HTTP client for a manual connectivity test.
- Includes a TVWindow HDMI test path using the public Tizen TVWindow API.
- Does not capture HDMI frames, perform OCR, or translate live subtitles yet.
- Does not require root access or firmware changes.

## Build prerequisites

Samsung TV applications must be packaged as signed `.wgt` files. Samsung's documented workflow requires Tizen Studio with the Web CLI, Samsung TV Extension, Samsung Certificate Extension, and a valid Samsung certificate profile for the target TV. The certificate profile includes an author certificate and a distributor certificate associated with the TV's DUID.

Official references:
- https://developer.samsung.com/smarttv/develop/getting-started/using-sdk/command-line-interface.html
- https://developer.samsung.com/smarttv/develop/tools/additional-tools/vscode/creating-certificates.html

Typical CLI sequence after installing the SDK and creating a certificate profile:

```sh
tizen build-web -- pip-overlay
tizen package -t wgt -s <CERTIFICATE_PROFILE_NAME> -- pip-overlay/.buildResult
```

The generated WGT must remain signed. Do not edit its contents after packaging.

## Important test limitations

The current LibreTranslate URL is a public demonstration endpoint. It is not a guaranteed production service and may rate-limit or become unavailable. No API key is embedded in the app.

The HDMI path uses TVWindow's documented `MAIN` window with `BEHIND` z-position so the HTML page can be layered above the video window. Actual support and behavior must be verified on the target TV. Samsung also documents that general-purpose overlay apps are not supported; this experiment is not a system-wide overlay and must not be described as one.

## Safety

Do not enable root, install Vetro, modify firmware, or change the TV's system partition for this test. Test only a signed WGT built from this isolated branch.
