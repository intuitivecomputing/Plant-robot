# Snake Plant website

The project site for **Snake Plant**, the plant-inspired robot from *Plant-Inspired Robot Design Metaphors
for Ambient HRI* (HRI '26). It shares its design with the [M](https://intuitivecomputing.github.io/M-robot/)
and [Lantern](https://intuitivecomputing.github.io/Lantern-robot/) sites as the third volume of the
[open robot collective](https://openrobotcollective.com/).

Live at https://intuitivecomputing.github.io/Plant-robot/. The code is coming soon.

```bash
npm install
npm run dev          # http://localhost:5175
npm run build        # dist/, served from /
npm run build:pages  # dist/, served from the GitHub Pages path in scripts/build-pages.sh
```

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which typechecks, runs `scripts/build-pages.sh`, and
publishes `dist/` to GitHub Pages. GitHub Pages has no rewrites, so the script copies the page to
`build-guide.html` and to `404.html`.

## Layout

- `src/app/data/` holds every fact the pages show: paper metadata and links (`project.ts`), the build guide's
  sections (`buildGuide.ts`), and the collective's robot list (`collective.ts`).
- `src/styles/theme.css`, `src/app/components/layout.tsx`, and `src/app/routes.ts` are copied from the M and
  Lantern sites and should stay identical to them until the collective's design system is a shared package.
- `public/downloads/` holds the build guide PDF and two zips repackaged from `Plant_Robot_Files_12_7_26.zip`:
  `snake-plant-stl.zip` (the 7 parts to print) and `snake-plant-cad.zip` (their SolidWorks parts and assembly).
  File names are kept as the guide cites them. Update the sizes in `project.ts` when they change.
- `public/images/build-guide/` is the build guide PDF, one WebP per page. The robot images are cut from the
  guide's renders; the storyboard is the paper's Fig. 4.

## Bill of materials

`scripts/bom.py` holds the parts list. It writes both the spreadsheet (`public/downloads/snake-plant-bom.xlsx`) and
the `/bill-of-materials` page's data (`src/app/data/billOfMaterials.ts`), so edit the script, not those files:

```bash
python3 -m venv .venv && .venv/bin/pip install openpyxl   # once
.venv/bin/python scripts/bom.py
```

Values still to confirm are marked `TODO(release)` in the source.
