import { toJpeg, toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

export type ExportPaperSize = 'letter' | 'a4';

async function waitForPageImages(el: HTMLElement): Promise<void> {
  const imgs = Array.from(el.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode failure if image already painted
        }
      }
    })
  );
}

async function capturePageAsJpeg(el: HTMLElement): Promise<string> {
  await waitForPageImages(el);
  const baseOptions = {
    quality: 0.95,
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    cacheBust: false,
  };

  try {
    return await toJpeg(el, baseOptions);
  } catch {
    // Fallback if external stylesheet font rules are blocked by CORS in sandboxed environments
    return await toJpeg(el, {
      ...baseOptions,
      skipFonts: true,
    });
  }
}

async function captureNodeAsPng(el: HTMLElement, pixelRatio = 2): Promise<string> {
  await waitForPageImages(el);
  const baseOptions = {
    pixelRatio,
    backgroundColor: '#ffffff',
    cacheBust: false,
  };

  try {
    return await toPng(el, baseOptions);
  } catch {
    return await toPng(el, {
      ...baseOptions,
      skipFonts: true,
    });
  }
}

export async function exportNodeToPng(
  el: HTMLElement,
  filename: string,
  pixelRatio = 2
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors
    }
  }
  const dataUrl = await captureNodeAsPng(el, pixelRatio);
  const normalizedName = filename.toLowerCase().endsWith('.png') ? filename : `${filename}.png`;
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = normalizedName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportPreviewSlideToPdf(
  el: HTMLElement,
  widthPx: number,
  heightPx: number,
  filename: string
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors
    }
  }
  const dataUrl = await capturePageAsJpeg(el);
  const orientation = widthPx >= heightPx ? 'landscape' : 'portrait';
  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [widthPx, heightPx],
    hotfixes: ['px_scaling'],
    compress: true,
  });
  pdf.addImage(dataUrl, 'JPEG', 0, 0, widthPx, heightPx, undefined, 'FAST');
  const normalizedName = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`;
  pdf.save(normalizedName);
}

export async function exportPagesToPdf(
  containerEl: HTMLElement,
  paperSize: ExportPaperSize,
  filename: string,
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const pageElements = Array.from(containerEl.querySelectorAll<HTMLElement>('.print-page'));

  if (pageElements.length === 0) {
    throw new Error('ไม่พบหน้าใบงานสำหรับส่งออกเป็น PDF');
  }

  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness errors and proceed
    }
  }

  const isLetter = paperSize === 'letter';
  const pageW = isLetter ? 8.5 : 210;
  const pageH = isLetter ? 11 : 297;

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: isLetter ? 'in' : 'mm',
    format: isLetter ? 'letter' : 'a4',
    compress: true,
  });

  const total = pageElements.length;

  for (let i = 0; i < total; i++) {
    onProgress?.(i + 1, total);

    // Yield briefly so the progress indicator updates cleanly in the UI
    await new Promise((resolve) => setTimeout(resolve, 16));

    const dataUrl = await capturePageAsJpeg(pageElements[i]);

    if (i > 0) {
      pdf.addPage(isLetter ? 'letter' : 'a4', 'portrait');
    }

    pdf.addImage(dataUrl, 'JPEG', 0, 0, pageW, pageH, undefined, 'FAST');
  }

  const normalizedName = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`;
  pdf.save(normalizedName);
}
