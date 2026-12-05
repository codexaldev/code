/**
 * Extract WebP image sequences from public/videos/scroll-video.mp4 for desktop and mobile.
 *
 * Exact ffmpeg reference commands (Windows PowerShell compatible):
 *
 * Desktop sequence (max 1920px wide, 15 fps -> 150 frames from 10s video, <= 150 KB/frame):
 *   ffmpeg -y -i public/videos/scroll-video.mp4 -vf "fps=15,scale='min(1920,iw)':-2:flags=lanczos" -c:v libwebp -quality 78 -compression_level 5 public/images/scroll-sequence/frame_%04d.webp
 *
 * Mobile sequence (960px wide, 15 fps -> 150 frames, lightweight for cellular loading):
 *   ffmpeg -y -i public/videos/scroll-video.mp4 -vf "fps=15,scale='min(960,iw)':-2:flags=lanczos" -c:v libwebp -quality 68 -compression_level 5 public/images/scroll-sequence-mobile/frame_%04d.webp
 */

import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(SCRIPT_DIR, '..');
const SOURCE_VIDEO = join(PROJECT_ROOT, 'public', 'videos', 'scroll-video.mp4');

const TARGET_FPS = 15;

const VARIANTS = [
    {
        name: 'desktop',
        outputDir: join(PROJECT_ROOT, 'public', 'images', 'scroll-sequence'),
        maxWidth: 1920,
        maxBytesPerFrame: 150 * 1024,
        qualitySteps: [80, 74, 68, 62, 55, 48],
    },
    {
        name: 'mobile',
        outputDir: join(
            PROJECT_ROOT,
            'public',
            'images',
            'scroll-sequence-mobile',
        ),
        maxWidth: 960,
        maxBytesPerFrame: 65 * 1024,
        qualitySteps: [72, 65, 58, 50, 42],
    },
];

function checkFfmpegAvailable() {
    const result = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });

    return result.status === 0;
}

function clearExistingFrames(directory) {
    if (!existsSync(directory)) {
        mkdirSync(directory, { recursive: true });

        return;
    }

    for (const fileName of readdirSync(directory)) {
        if (/^frame_\d+\.webp$/i.test(fileName)) {
            rmSync(join(directory, fileName), { force: true });
        }
    }
}

function measureFrames(directory) {
    const frameFiles = readdirSync(directory)
        .filter((fileName) => /^frame_\d+\.webp$/i.test(fileName))
        .sort();

    let maxBytes = 0;
    let totalBytes = 0;
    let largestFile = '';

    for (const fileName of frameFiles) {
        const size = statSync(join(directory, fileName)).size;
        totalBytes += size;

        if (size > maxBytes) {
            maxBytes = size;
            largestFile = fileName;
        }
    }

    return {
        count: frameFiles.length,
        maxBytes,
        totalBytes,
        largestFile,
    };
}

function formatKilobytes(bytes) {
    return `${(bytes / 1024).toFixed(2)} KB`;
}

function formatMegabytes(bytes) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function extractVariant(variant) {
    let finalStats = null;
    let usedQuality = variant.qualitySteps[0];

    for (const quality of variant.qualitySteps) {
        clearExistingFrames(variant.outputDir);
        usedQuality = quality;

        const outputPattern = join(variant.outputDir, 'frame_%04d.webp');
        const args = [
            '-y',
            '-loglevel',
            'error',
            '-i',
            SOURCE_VIDEO,
            '-vf',
            `fps=${TARGET_FPS},scale='min(${variant.maxWidth},iw)':-2:flags=lanczos`,
            '-c:v',
            'libwebp',
            '-quality',
            String(quality),
            '-compression_level',
            '5',
            outputPattern,
        ];

        const run = spawnSync('ffmpeg', args, { encoding: 'utf8' });

        if (run.status !== 0) {
            throw new Error(
                `ffmpeg failed for ${variant.name} (quality ${quality}): ${run.stderr || run.stdout}`,
            );
        }

        const stats = measureFrames(variant.outputDir);
        finalStats = stats;

        if (stats.maxBytes <= variant.maxBytesPerFrame) {
            break;
        }
    }

    if (!finalStats || finalStats.count === 0) {
        throw new Error(`No frames were generated for ${variant.name}.`);
    }

    console.log(
        `[${variant.name}] frames=${finalStats.count} | quality=${usedQuality} | max=${formatKilobytes(finalStats.maxBytes)} (${finalStats.largestFile}) | total=${formatMegabytes(finalStats.totalBytes)} (${formatKilobytes(finalStats.totalBytes)})`,
    );
}

function main() {
    if (!existsSync(SOURCE_VIDEO)) {
        console.error(`Source video not found: ${SOURCE_VIDEO}`);
        process.exit(1);
    }

    if (!checkFfmpegAvailable()) {
        console.error(
            'ffmpeg is not available in PATH. Install ffmpeg and re-run: npm run extract-scroll-frames',
        );
        process.exit(1);
    }

    console.log(`Extracting scroll sequence frames from ${SOURCE_VIDEO}...`);

    for (const variant of VARIANTS) {
        extractVariant(variant);
    }
}

main();
