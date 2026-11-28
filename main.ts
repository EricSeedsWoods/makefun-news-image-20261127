/**
 * make.fun news-image-20261127 entrypoint
 *
 * Copies the generated Friday 27 November 2026 world news broadsheet
 * (entry.png) to the target output directory specified by MAKEFUN_OUTPUT_DIR
 * (defaulting to /output/entry.png in production).
 *
 * Runtime: Node.js 22 (Standard Library only)
 */

import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

function deployEntryImage(): void {
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const sourceImage = resolve(currentDir, 'entry.png');
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const targetFile = resolve(targetDir, 'entry.png');

  if (!existsSync(sourceImage)) {
    throw new Error(`Source news broadsheet image not found at: ${sourceImage}`);
  }

  // Ensure destination directory exists prior to copy
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }

  copyFileSync(sourceImage, targetFile);
  console.log(`Successfully published daily news broadsheet to: ${targetFile}`);
}

deployEntryImage();
