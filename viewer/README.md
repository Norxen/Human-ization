# Human-ization Markdown Viewer

Small Angular app for browsing the project documentation stored in `../docs`.

## Development

```powershell
npm.cmd install
npm.cmd start
```

`prestart` runs `npm run sync-docs`, which copies `../docs` into `public/docs` and generates `public/docs-index.json`.

## Production build

```powershell
npm.cmd run build
```

For GitHub Pages, the root workflow builds this app with the repository name as `base-href`.
