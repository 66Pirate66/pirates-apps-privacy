# Test report

Date: 30 November 2026

Automated validation checks:

- required routes and shared assets exist;
- exactly 84 unique locale codes exist;
- the four RTL locales are marked RTL;
- German and English policy sections exist on the main and Shopping pages;
- Shopping version, Billing 9.1.0 and encryption details are present;
- no analytics or third-party script/font resources are included;
- internal relative links resolve to files or directories;
- language selection code preserves the current route and uses no browser storage.

Manual release checks still required after GitHub Pages deployment: keyboard traversal, responsive layout on representative phones/tablets/desktops, visual RTL review, and live HTTP checks for `/`, `/shopping/`, `/music/` and `/website/`.

