// Paper metadata and outbound links, shared by every page so each one only
// changes here. A `null` value isn't available yet and is hidden in the UI.
//
// TODO(release): confirm every value marked TODO(release) before going public.

import { withBase } from "../routes";

export interface Author {
    name: string;
    /** 1-based indices into AFFILIATIONS. */
    affiliations: number[];
    /** Co-first author; marked with an asterisk. */
    equalContribution?: boolean;
    url?: string;
}

/** The robot. The paper covers four plant prototypes; this site is about one of them. */
export const ROBOT_NAME = "Snake Plant";

export const PAPER_TITLE = "Plant-Inspired Robot Design Metaphors for Ambient HRI";
export const PAPER_AWARD = "Best Paper Honorable Mention";

export const VENUE = "ACM/IEEE International Conference on Human-Robot Interaction";
export const VENUE_SHORT = "HRI ’26";
export const VENUE_PLACE = "Edinburgh, Scotland";
export const YEAR = 2026;

export const AUTHORS: Author[] = [
    { name: "Victor Nikhil Antony", affiliations: [1] },
    { name: "Adithya R N", affiliations: [1] },
    { name: "Sarah Derrick", affiliations: [1] },
    { name: "Zhili Gong", affiliations: [2] },
    { name: "Peter M. Donley", affiliations: [1] },
    { name: "Chien-Ming Huang", affiliations: [1] },
];

/** Index 0 is superscript 1. */
export const AFFILIATIONS = ["Johns Hopkins University", "Rice University"];

// TODO(release): confirm the copyright holder (this is the M site's).
export const COPYRIGHT_HOLDER = "Intuitive Computing Laboratory, Johns Hopkins University";

export const DOI = "10.1145/3757279.3785645";
export const PAPER_URL = `https://doi.org/${DOI}`;
export const ARXIV_URL = "https://arxiv.org/abs/2601.22387";

// TODO(release): public contact address. Hidden until set.
export const CONTACT_EMAIL: string | null = null;

// TODO(release): funding / acknowledgments line for the footer. Hidden until set.
export const ACKNOWLEDGMENTS: string | null = null;

export const BUILD_GUIDE_PDF_URL = withBase("/downloads/snake-plant-build-guide.pdf");

/** The build guide is adapted from his original; its every page credits him. */
export const BUILD_GUIDE_CREDIT = "Brendan Glennon";

// TODO(release): the code is coming soon. Set it here to show it.
export const CODE_URL: string | null = null;

/** The bill of materials as a spreadsheet. scripts/bom.py writes it and the /bill-of-materials page's data. */
export const BOM_SHEET_URL = withBase("/downloads/snake-plant-bom.xlsx");

/**
 * The parts the build guide prints, and their SolidWorks sources, repackaged
 * from Plant_Robot_Files_12_7_26.zip. File names are kept as the guide cites them.
 */
export const PRINT_FILES_URL = withBase("/downloads/snake-plant-stl.zip");
export const PRINT_FILES_COUNT = 7;
export const PRINT_FILES_SIZE = "450 kb";
export const CAD_URL = withBase("/downloads/snake-plant-cad.zip");
export const CAD_SIZE = "9.7 mb";

export const WEBSITE_REPO_URL: string | null = "https://github.com/intuitivecomputing/Plant-robot";

/** Google Drive videos. TODO(release): consider YouTube, as the M site uses. */
export const VIDEOS = {
    desk: { id: "1EOOfM1vb8Q-XgO7xf0hZRWlhszLRGb4p", title: "Snake Plant on a desk: greeting, wilting with a slouch, and celebrating" },
};

/** The same as Lantern's. */
export const LICENSES: { software: string | null; hardware: string | null; content: string | null } = {
    software: "CC0 1.0",
    hardware: null,
    content: null,
};

export const BIBTEX = `@inproceedings{antony${YEAR}plant,
  title     = {Plant-Inspired Robot Design Metaphors for Ambient HRI},
  author    = {Antony, Victor Nikhil and {R N}, Adithya and Derrick, Sarah and
               Gong, Zhili and Donley, Peter M. and Huang, Chien-Ming},
  booktitle = {Proceedings of the 21st ACM/IEEE International Conference on Human-Robot Interaction},
  series    = {HRI '26},
  year      = {${YEAR}},
  address   = {Edinburgh, Scotland, UK},
  publisher = {ACM},
  doi       = {${DOI}}
}`;
