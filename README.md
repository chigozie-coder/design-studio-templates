# Vessel Design Studio Templates

Public, editable `.vds` templates for Vessel Design Studio.

## Catalog

The client loads the small `catalog/v1.json` index first, then requests only the selected catalog page and the selected `.vds` template. Templates are grouped by `starter`, `medium`, and `advanced` complexity so the browser does not need to download the entire catalog before opening the studio.

CDN base:

`https://cdn.jsdelivr.net/gh/chigozie-coder/design-studio-templates@main/`

## Template format

Each template is a Fabric-compatible Vessel Design Spec:

```json
{
  "format": "vds",
  "version": 2,
  "name": "Template name",
  "width": 1080,
  "height": 1080,
  "canvas": { "version": "6.0.0", "objects": [] }
}
```

All template layers remain editable after loading. Generated visual assets in `assets/` were made for this catalog and are served through jsDelivr alongside the templates.
