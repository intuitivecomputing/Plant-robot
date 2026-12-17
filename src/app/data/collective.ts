// Shared with the M and Lantern sites (intuitivecomputing/M-robot,
// apps/M-website/src/app/data/collective.ts; intuitivecomputing/Lantern-robot,
// src/app/data/collective.ts). Only CURRENT_ROBOT_ID should differ; until this
// site is live, theirs also lack the plant entry. Change all three together.

// The open robot collective: every robot's site names its siblings, like
// volumes in one series. Add a robot here, on each sibling's site, and on the
// collective's site (intuitivecomputing/open-robot-collective) to list it everywhere.

export interface CollectiveRobot {
    id: string;
    name: string;
    url: string;
}

export const COLLECTIVE_NAME = "open robot collective";
export const COLLECTIVE_URL = "https://openrobotcollective.com/";

export const ROBOTS: CollectiveRobot[] = [
    { id: "m", name: "m", url: "https://intuitivecomputing.github.io/M-robot/" },
    // The HRI '26 paper cites https://lantern-website-iota.vercel.app/; keep
    // that address working (or redirecting here).
    { id: "lantern", name: "lantern", url: "https://intuitivecomputing.github.io/Lantern-robot/" },
    { id: "plant", name: "plant", url: "https://intuitivecomputing.github.io/Plant-robot/" },
];

/** This site's entry in ROBOTS. */
export const CURRENT_ROBOT_ID = "plant";
