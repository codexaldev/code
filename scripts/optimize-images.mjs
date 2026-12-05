/**
 * Generate optimized WebP photography assets in public/images/ while preserving originals.
 *
 * Targets: photo-1, photo-2, photo-3, and studio-photo (if present).
 * Constraints: max width 2000px (no upscaling), target size <= 250 KB per image.
 *
 * Exact ffmpeg reference command:
 *   ffmpeg -y -i public/images/photo-1.jpg -vf "scale='min(2000,iw)':-2:flags=lanczos" -c:v libwebp -quality 84 -compression_level 5 public/images/photo-1.webp
 */

import { spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(SCRIPT_DIR, '..');
const IMAGES_DIR = join(PROJECT_ROOT, 'public', 'images');

const BASE_NAMES = ['photo-1', 'photo-2', 'photo-3', 'studio-photo'];
const SOURCE_EXTENSIONS = ['.jpg', '.jpeg', '.png'];
const MAX_WIDTH = 2000;
const MAX_BYTES = 250 * 1024;
const QUALITY_STEPS = [86, 80, 74, 68, 60, 52];

function findSourceFile(baseName) {
    for (const ext of SOURCE_EXTENSIONS) {
        const candidate = join(IMAGES_DIR, `${baseName}${ext}`);

        if (existsSync(candidate)) {
            return candidate;
        }
    }

    return null;
}

function optimizeImage(baseName, sourcePath) {
    const targetPath = join(IMAGES_DIR, `${baseName}.webp`);
    let finalBytes = 0;
    let usedQuality = QUALITY_STEPS[0];

    for (const quality of QUALITY_STEPS) {
        usedQuality = quality;
        const args = [
            '-y',
            '-loglevel',
            'error',
            '-i',
            sourcePath,
            '-vf',
            `scale='min(${MAX_WIDTH},iw)':-2:flags=lanczos`,
            '-c:v',
            'libwebp',
            '-quality',
            String(quality),
            '-compression_level',
            '5',
            targetPath,
        ];

        const run = spawnSync('ffmpeg', args, { encoding: 'utf8' });

        if (run.status !== 0) {
            throw new Error(
                `ffmpeg failed for ${baseName} (quality ${quality}): ${run.stderr || run.stdout}`,
            );
        }

        finalBytes = statSync(targetPath).size;

        if (finalBytes <= MAX_BYTES) {
            break;
        }
    }

    const originalBytes = statSync(sourcePath).size;
    console.log(
        `[${baseName}] ${(originalBytes / 1024).toFixed(2)} KB -> ${(finalBytes / 1024).toFixed(2)} KB (quality=${usedQuality})`,
    );
}

function main() {
    const check = spawnSync('ffmpeg', ['-version'], { encoding: 'utf8' });

    if (check.status !== 0) {
        console.error(
            'ffmpeg is not available in PATH. Install ffmpeg and re-run: npm run optimize-images',
        );
        process.exit(1);
    }

    let processedCount = 0;

    for (const baseName of BASE_NAMES) {
        const sourcePath = findSourceFile(baseName);

        if (!sourcePath) {
            console.log(`[${baseName}] skipped (source file not found)`);
            continue;
        }

        optimizeImage(baseName, sourcePath);
        processedCount += 1;
    }

    console.log(`Optimized ${processedCount} photo(s) to WebP.`);
}

main();
