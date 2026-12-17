// Build guide structure: sections mapped to page ranges of the PDF. The PDF
// itself numbers steps 1–24; the sections group them for navigation.

import { withBase } from "../routes";

export interface BuildGuideSection {
    id: string;
    label: string;
    startPage: number;
    endPage: number;
}

export const buildGuideSections: BuildGuideSection[] = [
    { id: "cover", label: "Cover", startPage: 1, endPage: 1 },
    { id: "parts", label: "Parts", startPage: 2, endPage: 3 },
    { id: "printing", label: "Printing", startPage: 4, endPage: 7 },
    { id: "electronics", label: "Steps 1–9 · electronics", startPage: 8, endPage: 17 },
    { id: "power", label: "Steps 10–14 · power", startPage: 18, endPage: 22 },
    { id: "leaves", label: "Steps 15–20 · leaves", startPage: 23, endPage: 28 },
    { id: "finish", label: "Steps 21–24 · finish", startPage: 29, endPage: 34 },
];

export const BUILD_GUIDE_PAGES = 34;

export const BUILD_GUIDE_STEPS = 24;

export const BUILD_GUIDE_PDF_SIZE = "13.5 mb";

/** The guide's checklist of every part, until the bill of materials is out. */
export const PARTS_CHECKLIST_PAGE = 2;

export const buildGuidePageImage = (pageNum: number) => withBase(`/images/build-guide/page-${pageNum}.webp`);

/** Anchor for one page of the guide, e.g. /build-guide#page-10. */
export const buildGuidePageAnchor = (pageNum: number) => `page-${pageNum}`;
