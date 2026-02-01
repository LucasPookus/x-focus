# Privacy Policy for X-Focus

**Last Updated:** February 1, 2026

## Overview

X-Focus is a Chrome extension that provides distraction-free browsing on X.com (formerly Twitter). This privacy policy explains how the extension handles your data.

## Data Collection

**X-Focus does not collect any personal data.**

The extension stores only one piece of information:
- A single boolean value (`xFocusEnabled`) that remembers whether the extension is turned on or off

## Data Storage

Your toggle preference is stored using Chrome's built-in `chrome.storage.sync` API. This means:
- The setting is stored locally in your browser
- If you are signed into Chrome, your preference syncs across your Chrome browsers through your Google account
- This sync is handled entirely by Chrome/Google, not by X-Focus
- No data is sent to any servers owned or operated by X-Focus

## Third-Party Services

X-Focus does not use:
- Analytics or tracking
- Third-party APIs
- External servers
- Advertising networks

## Permissions

The extension requires minimal permissions:
- **Access to X.com:** To apply the distraction-free view
- **Storage:** To save your on/off preference

## Data Sharing

X-Focus does not share any data with anyone. There is no data to share.

## Changes to This Policy

If this privacy policy changes, the updated version will be posted here with a new "Last Updated" date.

## Contact

If you have questions about this privacy policy, please open an issue on the [GitHub repository](https://github.com/LucasPookus/x-focus).
