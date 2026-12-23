---
id: "r1viewer4s"
type: "solution"
name: "Open the remote viewer by its file, not its folder"
tags:
  - "status:in-review"
  - "problem:connecting-to-a-computer-from-a-browser-shows-page-not-found"
order: "zzZ2"
created: "2026-12-23T21:10:00Z"
updated: "2026-12-23T21:10:00Z"
---

## Summary

The site serves its home page for a folder's address, so the frame opens the viewer's own file. The tests now serve folders as the site does, so they fail if the address is a folder again.

## Testing

1. Publish the site and reload it.
2. Connect to a computer from the Account panel: its Task Proxy shows.
