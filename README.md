# Vessel Design Studio Templates

An open, editable VDS template catalog for Vessel Design Studio. The catalog is paginated for fast loading and grouped by Starter, Medium, and Advanced complexity. Each template uses real editable Fabric image objects, a purposeful object stack, and an art-directed reading path rather than a single generic layout.

## Catalog

- Catalog index: `catalog/v1.json`
- Page manifests: `catalog/pages/{page}.json`
- Templates: `templates/{level}/{template}.vds`
- Image assets: `assets/`

Vessel loads the catalog from jsDelivr, fetches only the active page, and imports a template only after selection.
