import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';

const file = process.argv[2];
const pageNum = Number(process.argv[3]);
const out = process.argv[4];

const data = new Uint8Array(fs.readFileSync(file));
const doc = await pdfjs.getDocument({ data }).promise;
console.log('numPages:', doc.numPages);
const page = await doc.getPage(pageNum);
const vp = page.getViewport({ scale: 1.5 });
const canvas = createCanvas(vp.width, vp.height);
const ctx = canvas.getContext('2d');
await page.render({ canvasContext: ctx, viewport: vp }).promise;
fs.writeFileSync(out, canvas.toBuffer('image/png'));
console.log('wrote', out, vp.width + 'x' + vp.height);
