import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const DIR = join(__dirname, "../src/content/projects/en");
const PUBLIC = join(__dirname, "../public");

/** Card loops play on scroll: keep each one light enough for mobile data. */
const MAX_VIDEO_BYTES = 800 * 1024;

const videos = readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .flatMap((file) => {
        const text = readFileSync(join(DIR, file), "utf-8");
        const line = text.match(/^video:\s*"([^"]+)"\s*$/m);
        return line ? [{ file, video: line[1] }] : [];
    });

describe("project videos", () => {
    it.each(videos)("$file points to an existing video", ({ video }) => {
        expect(existsSync(join(PUBLIC, video))).toBe(true);
    });

    it.each(videos)("$file keeps its video under 800 KB", ({ video }) => {
        expect(statSync(join(PUBLIC, video)).size).toBeLessThanOrEqual(
            MAX_VIDEO_BYTES,
        );
    });
});
