import { useState, type MouseEvent } from "react";
import {
    AFFILIATIONS,
    AUTHORS,
    BIBTEX,
    BOM_URL,
    BUILD_GUIDE_CREDIT,
    BUILD_GUIDE_PDF_URL,
    CAD_SIZE,
    CAD_URL,
    CODE_URL,
    DOI,
    PAPER_AWARD,
    PAPER_TITLE,
    PAPER_URL,
    PRINT_FILES_COUNT,
    PRINT_FILES_SIZE,
    PRINT_FILES_URL,
    ROBOT_NAME,
    VENUE_PLACE,
    VENUE_SHORT,
    VIDEOS,
} from "../data/project";
import {
    BUILD_GUIDE_PAGES,
    BUILD_GUIDE_PDF_SIZE,
    BUILD_GUIDE_STEPS,
    PARTS_CHECKLIST_PAGE,
    buildGuidePageAnchor,
} from "../data/buildGuide";
import { pathForPage, withBase, type Page } from "../routes";
import { DriveVideo } from "./DriveVideo";
import { Caption, ChapterRow, Container, HairlineGrid, Label } from "./layout";

interface HomePageProps {
    onPageChange: (page: Page, anchor?: string) => void;
}

const hasEqualContribution = AUTHORS.some((author) => author.equalContribution);

/** The leaves at both ends of their travel, from the build guide's step 21. */
const poses = [
    { name: "at rest", image: withBase("/images/snake-plant-rest.webp"), width: 362, height: 390, alt: "Snake Plant with its three leaves curled down over the pot", figure: "1a" },
    { name: "lines pulled", image: withBase("/images/snake-plant-pulled.webp"), width: 357, height: 548, alt: "Snake Plant with its three leaves standing upright", figure: "1b" },
];

/** Pages of the build guide shown as plates; each links to its page in the guide. */
const plates = [
    { page: 6, figure: "Plate I.", detail: "printing the leaves", alt: "Build guide: three leaves laid flat on the print bed, with a cut through the line channel" },
    { page: 24, figure: "Plate II.", detail: "step 16 · thread the lines", alt: "Build guide step 16: fishing lines threaded through hidden channels in the top" },
    { page: 29, figure: "Plate III.", detail: "the final wiring diagram", alt: "Build guide: wiring diagram for the Arduino, two stepper drivers, two motors, and the 12 V supply" },
];

export function HomePage({ onPageChange }: HomePageProps) {
    const go = (page: Page, anchor?: string) => (e: MouseEvent) => {
        e.preventDefault();
        onPageChange(page, anchor);
    };

    const partsAnchor = buildGuidePageAnchor(PARTS_CHECKLIST_PAGE);

    return (
        <main>
            <Container className="pt-6">
                <HairlineGrid as="section">
                    <div className="flex min-w-0 grow-[3] basis-[540px] flex-col bg-sheet px-6 pt-14 pb-10 md:px-12 md:pt-18">
                        <Label className="mb-10">
                            {VENUE_SHORT.toLowerCase()} · {VENUE_PLACE.toLowerCase()} · {PAPER_AWARD.toLowerCase()}
                        </Label>
                        <h1 className="text-[clamp(56px,6.5vw,88px)] leading-[0.95] font-light tracking-[-0.03em]">{ROBOT_NAME}</h1>
                        <p className="mt-3.5 text-[clamp(26px,3vw,40px)] leading-tight font-light italic">{PAPER_TITLE}</p>
                        <p className="mt-12 text-xl">
                            {AUTHORS.map((author, i) => (
                                <span key={author.name}>
                                    {/* Keep each name on one line ("Chien-Ming" would break at the hyphen). */}
                                    <span className="whitespace-nowrap">
                                        {author.name}
                                        <sup>
                                            {author.affiliations.join(",")}
                                            {author.equalContribution && "*"}
                                        </sup>
                                    </span>
                                    {i < AUTHORS.length - 1 && ", "}
                                </span>
                            ))}
                        </p>
                        <Label small className="mt-1">
                            {AFFILIATIONS.map((affiliation, i) => `${i + 1} ${affiliation.toLowerCase()}`).join(" · ")}
                            {hasEqualContribution && " · * equal contribution"}
                        </Label>
                        <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-3 pt-10 font-mono text-sm">
                            <a
                                href={PAPER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center bg-ink px-5 text-white no-underline hover:bg-toned hover:text-white"
                            >
                                read the paper ↗
                            </a>
                            <a href={pathForPage("build-guide")} onClick={go("build-guide")} className="inline-flex min-h-12 items-center">
                                build one →
                            </a>
                        </div>
                    </div>
                    <figure className="m-0 flex min-w-0 grow-[2] basis-[420px] flex-col bg-shell-moss">
                        <div className="flex min-h-[440px] grow items-end justify-center px-6 pt-10 pb-6">
                            <img
                                src={withBase("/images/snake-plant.webp")}
                                alt="Snake Plant: three green leaves rising from a ribbed, round pot on a low base"
                                width={582}
                                height={900}
                                className="block h-auto max-h-[460px] w-auto animate-sway"
                            />
                        </div>
                        <figcaption className="flex justify-between gap-3 bg-sheet px-4.5 py-3 font-mono text-xs">
                            <span>snake plant / three leaves, one turning pot</span>
                            <span className="whitespace-nowrap text-label">fig. 0</span>
                        </figcaption>
                    </figure>
                </HairlineGrid>
            </Container>

            <section aria-labelledby="build-band-title" className="mt-6 bg-ink text-on-dark">
                <Container className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-16">
                    <h2 id="build-band-title" className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-light tracking-[-0.02em]">
                        Three leaves,
                        <br />
                        two motors.
                    </h2>
                    <div>
                        <p className="font-dot text-[clamp(72px,9vw,112px)] leading-[0.9]">{BUILD_GUIDE_STEPS}</p>
                        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[13px] text-on-dark-label">
                            <span>steps</span>
                            <a href={pathForPage("build-guide")} onClick={go("build-guide")} className="text-on-dark hover:text-on-dark">
                                build guide →
                            </a>
                            <span>bill of materials · coming soon</span>
                        </p>
                    </div>
                </Container>
            </section>

            <Container className="pt-6">
                <div className="flex flex-col gap-px border border-hairline bg-hairline">
                    <ChapterRow
                        id="preface"
                        number="01"
                        title="Preface"
                        note={
                            <>
                                {VENUE_SHORT.toLowerCase()}, {VENUE_PLACE.toLowerCase()}.
                                <br />
                                {PAPER_AWARD.toLowerCase()}.
                                <br />
                                doi:{" "}
                                <a href={PAPER_URL} target="_blank" rel="noopener noreferrer">
                                    {DOI}
                                </a>
                            </>
                        }
                    >
                        <p className="max-w-[700px] text-[23px] leading-normal">
                            Snake Plant is a robot modelled on a houseplant: a quiet presence that expresses itself by
                            leaning, drooping, and perking up.
                        </p>
                        <p className="mt-5 max-w-[700px]">
                            It began as one of four prototypes in our study of plants as metaphors for human–robot
                            interaction. It is open source: the build guide is here, and the code and bill of materials are
                            coming soon.
                        </p>
                    </ChapterRow>

                    <ChapterRow
                        id="form"
                        number="02"
                        title="Form"
                        note="tpu leaves, a pla pot, and two nema 17 steppers on tmc2226 drivers."
                    >
                        <p className="max-w-[700px]">
                            Each leaf is printed in TPU and curls over the pot at rest. A fishing line runs through a channel
                            in its spine. One stepper winds all three lines onto a spool, pulling the leaves upright, and lets
                            them out to droop. A second stepper turns the pot, and the angled top makes the plant lean as it
                            turns. Stepper drivers keep both nearly silent.
                        </p>
                        <HairlineGrid className="mt-8">
                            {poses.map((pose) => (
                                <figure key={pose.name} className="m-0 flex min-w-0 grow basis-[240px] flex-col bg-shell-moss">
                                    <div className="flex h-[340px] items-end justify-center px-6 pt-6 pb-5">
                                        <img
                                            src={pose.image}
                                            alt={pose.alt}
                                            width={pose.width}
                                            height={pose.height}
                                            loading="lazy"
                                            className="block w-auto max-w-full"
                                            // One scale for both, so the pots match: the taller pose is 300px.
                                            style={{ height: `${Math.round((pose.height / 548) * 300)}px` }}
                                        />
                                    </div>
                                    <figcaption className="flex justify-between gap-2 bg-sheet px-3.5 py-2.5 font-mono text-xs">
                                        <span>snake plant / {pose.name}</span>
                                        <span className="text-label">fig. {pose.figure}</span>
                                    </figcaption>
                                </figure>
                            ))}
                        </HairlineGrid>
                    </ChapterRow>

                    <ChapterRow
                        id="at-a-desk"
                        number="03"
                        title="At a desk"
                        note="one of the paper's storyboards, annotated by workshop participants."
                    >
                        <p className="max-w-[700px]">
                            On a desk, it mirrors your posture: upright while you sit well, drooping as you slouch, recovering
                            when you sit up. It greets you at the start of the day and celebrates at the end.
                        </p>
                        <figure className="m-0 mt-8 border border-hairline bg-sheet">
                            <DriveVideo id={VIDEOS.desk.id} title={VIDEOS.desk.title} lazy className="block aspect-video w-full bg-ink" />
                            <figcaption className="border-t border-hairline px-3.5 py-2.5 text-base">
                                <span className="italic">Fig. 2.</span>{" "}
                                <span className="font-mono text-xs text-label">greet, wilt, celebrate</span>
                            </figcaption>
                        </figure>
                        <figure className="m-0 mt-6 border border-hairline bg-sheet p-4">
                            <img
                                src={withBase("/images/snake-plant-storyboard.webp")}
                                alt="Three storyboard frames of a person at a desk with Snake Plant, annotated with participants' comments: praise for the greeting and the end-of-day clap, critiques about posture sensing and reminder frequency, and ideas such as larger leaves or a display on the pot"
                                width={2400}
                                height={838}
                                loading="lazy"
                                className="block h-auto w-full"
                            />
                            <Caption figure="Fig. 3.">annotated portfolio · green praise, red critique, blue question, purple idea</Caption>
                        </figure>
                    </ChapterRow>

                    <ChapterRow
                        id="making"
                        number="04"
                        title="Making"
                        note={
                            <>
                                <a href={pathForPage("build-guide")} onClick={go("build-guide")}>
                                    open the build guide →
                                </a>
                                <br />
                                <a href={BUILD_GUIDE_PDF_URL} download>
                                    build-guide.pdf ↓
                                </a>
                                <br />
                                {BUILD_GUIDE_PAGES} pages · {BUILD_GUIDE_STEPS} steps
                                <br />
                                based on the original guide by {BUILD_GUIDE_CREDIT.toLowerCase()}
                            </>
                        }
                    >
                        <p className="max-w-[700px]">
                            The pot, top, base, and spool print in PLA; the leaves print in TPU. An Arduino Uno drives both
                            steppers from a 12 V supply. The illustrated guide goes from printed parts through the wiring to
                            tensioning the leaves on a finished robot.
                        </p>
                        <HairlineGrid className="mt-8">
                            {plates.map((plate) => {
                                const anchor = buildGuidePageAnchor(plate.page);
                                return (
                                    <figure key={plate.figure} className="m-0 min-w-0 grow basis-[220px] bg-sheet p-3">
                                        <a
                                            href={`${pathForPage("build-guide")}#${anchor}`}
                                            onClick={go("build-guide", anchor)}
                                            className="group relative block"
                                        >
                                            <img
                                                src={withBase(`/images/build-guide/page-${plate.page}.webp`)}
                                                alt={plate.alt}
                                                loading="lazy"
                                                className="block aspect-video w-full object-cover"
                                            />
                                            <span className="absolute inset-0 flex items-center justify-center bg-ink/75 font-mono text-[13px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                                                go to build guide →
                                            </span>
                                        </a>
                                        <Caption figure={plate.figure}>
                                            {plate.detail} · <span className="whitespace-nowrap">p. {plate.page}</span>
                                        </Caption>
                                    </figure>
                                );
                            })}
                        </HairlineGrid>
                    </ChapterRow>

                    <section id="appendix-a" className="flex scroll-mt-6 flex-wrap gap-px" aria-labelledby="appendix-a-title">
                        <div className="grow basis-60 bg-sheet px-6 py-8 md:px-7">
                            <Label>a</Label>
                            <h2 id="appendix-a-title" className="mt-1 text-[34px] leading-tight font-normal">
                                Files
                            </h2>
                        </div>
                        <div className="flex min-w-0 grow-[999] basis-[600px] flex-wrap gap-px">
                            <FileCell href={BUILD_GUIDE_PDF_URL} title="Build guide" meta={`pdf · ${BUILD_GUIDE_PAGES} pages · ${BUILD_GUIDE_PDF_SIZE}`} download />
                            {BOM_URL ? (
                                <FileCell href={BOM_URL} title="Bill of materials" meta="with vendor links" />
                            ) : (
                                <FileCell
                                    href={`${pathForPage("build-guide")}#${partsAnchor}`}
                                    onClick={go("build-guide", partsAnchor)}
                                    title="Bill of materials"
                                    meta={`coming soon · parts checklist, p. ${PARTS_CHECKLIST_PAGE}`}
                                />
                            )}
                            <FileCell
                                href={PRINT_FILES_URL}
                                title="3D print files"
                                meta={`stl · ${PRINT_FILES_COUNT} parts · ${PRINT_FILES_SIZE}`}
                                download
                            />
                            <FileCell href={CODE_URL} title="Code" meta="arduino" />
                            <FileCell href={CAD_URL} title="CAD" meta={`solidworks · parts and assembly · ${CAD_SIZE}`} download />
                        </div>
                    </section>

                    <CitationRow />
                </div>
            </Container>
        </main>
    );
}

interface FileCellProps {
    /** Without one, the cell is marked as coming soon. */
    href: string | null;
    title: string;
    meta: string;
    download?: boolean;
    /** Set for a page on this site, opened in place. */
    onClick?: (e: MouseEvent) => void;
}

function FileCell({ href, title, meta, download, onClick }: FileCellProps) {
    const body = (
        <span>
            <span className="block text-xl">{title}</span>
            <span className="block font-mono text-xs text-label">{href ? meta : `${meta} · coming soon`}</span>
        </span>
    );
    const cell = "flex min-w-0 grow basis-[260px] justify-between gap-3 bg-sheet p-6";

    if (!href) {
        return <div className={`${cell} text-label`}>{body}</div>;
    }

    const external = !download && !onClick;
    return (
        <a
            href={href}
            onClick={onClick}
            download={download || undefined}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${cell} text-ink no-underline hover:bg-chrome hover:text-ink`}
        >
            {body}
            <span aria-hidden="true" className="font-mono">
                {download ? "↓" : onClick ? "→" : "↗"}
            </span>
        </a>
    );
}

function CitationRow() {
    const [copied, setCopied] = useState(false);

    const copy = () => {
        navigator.clipboard?.writeText(BIBTEX).then(
            () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
            },
            () => setCopied(false)
        );
    };

    return (
        <section id="appendix-b" className="flex scroll-mt-6 flex-wrap gap-px" aria-labelledby="appendix-b-title">
            <div className="grow basis-60 bg-sheet px-6 py-8 md:px-7">
                <Label>b</Label>
                <h2 id="appendix-b-title" className="mt-1 text-[34px] leading-tight font-normal">
                    Citation
                </h2>
                <button
                    type="button"
                    onClick={copy}
                    className="mt-5 min-h-11 cursor-pointer border border-ink bg-sheet px-4 font-mono text-[13px] text-ink hover:bg-chrome"
                >
                    {copied ? "copied" : "copy bibtex"}
                </button>
            </div>
            <div className="min-w-0 grow-[999] basis-[600px] overflow-x-auto bg-sheet px-6 py-8 md:px-10">
                <pre className="m-0 font-mono text-[13px] leading-relaxed text-ink">{BIBTEX}</pre>
            </div>
        </section>
    );
}
