# Phuket photo library

## Goal
Prioritise a real photograph per entry, then three for attractions, two for foods and 7-Eleven items, three for souvenirs and one for essentials. A search result is a candidate, not permission to use a photo.

## Discover
Run the Photo discovery GitHub Actions workflow (or locally, Node 20+):
```sh
node tools/photo-library.cjs test
node tools/photo-library.cjs stats
node tools/photo-library.cjs discover --openverse
# Smaller batch:
node tools/photo-library.cjs discover --openverse --limit=10
```
The action uploads a phuket-photo-review artifact. Unzip it and open review.html locally. The report contains thumbnails, exact source links, creators, licences and queries for gaps. Source APIs are used only during development. Rate limits and individual failures appear in the report; rerun smaller batches if needed.

## Review
Inspect the actual original source page. Confirm that the author and commercial-use/derivative licence are correct, subject is relevant, and any trademark/privacy/other rights are cleared. Accept only CC BY, CC BY-SA, CC0 or verified public-domain images. Do not assume Openverse metadata alone proves rights. Do not copy images from commercial travel websites without written permission or affiliate-approved assets. No AI-generated product packaging. For food examples, mark illustrative rather than exact; avoid suggesting that a generic example shows a real venue or a specific 7-Eleven product. Enter a truthful caption and check both verification boxes plus Approve. Export approved-photos.json. Never auto-approve.

## Publish locally
```sh
npm install --no-save --package-lock=false sharp
node tools/photo-library.cjs publish /path/to/approved-photos.json
node tools/photo-library.cjs stats
git add assets/photos photo-library.js
git commit -m "Publish reviewed Phuket photo assets"
git push
```
Downloads are limited to 35 MB per image; Sharp converts to WebP within 1200 x 900, quality 78. Each entry retains original source, creator, licence, descriptive caption and transformation notice. The public site prefers these locally hosted assets and lazy-loads galleries. Keep existing IDs unchanged. Do not commit review artifacts, private photos or API keys.

## Known limitations
Existing Commons references are not yet downloaded or fully audited. The tool counts photo references, not confirmed rendered photos. Search coverage for proprietary products and commercial venues may be limited; secure permissions or take original photographs rather than force a poor match. The review report itself loads remote thumbnail previews; the public site does not use the discovery API. The workflow has read-only repository permissions and does not publish anything automatically.
