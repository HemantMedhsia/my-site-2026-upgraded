import { useCallback, useState } from 'react';
import { useResizeObserver } from '@wojtekmaj/react-hooks';
import { pdfjs, Document, Page } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';
import pdf from "/HemantMedhsiaUpdatedResume.pdf";
import { motion } from "motion/react";
import { Download, ExternalLink, FileText } from "lucide-react";

import type { PDFDocumentProxy } from 'pdfjs-dist';
import { Badge, GradientText, MagneticButton } from "../Ui";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const options = {
    cMapUrl: '/cmaps/',
    standardFontDataUrl: '/standard_fonts/',
};

const resizeObserverOptions = {};
const maxWidth = 800;

type PDFFile = string | File | null;

const stats = [
    { value: "3", label: "Roles shipped" },
    { value: "10+", label: "Projects built" },
    { value: "MERN · Java", label: "Core stack" },
];

export default function Resume() {
    const [file] = useState<PDFFile>(pdf);
    const [numPages, setNumPages] = useState<number>();
    const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);
    const [containerWidth, setContainerWidth] = useState<number>();

    const onResize = useCallback<ResizeObserverCallback>((entries) => {
        const [entry] = entries;
        if (entry) {
            setContainerWidth(entry.contentRect.width);
        }
    }, []);

    useResizeObserver(containerRef, resizeObserverOptions, onResize);

    function onDocumentLoadSuccess({ numPages: nextNumPages }: PDFDocumentProxy): void {
        setNumPages(nextNumPages);
    }

    const handleDownloadResume = () => {
        const link = document.createElement('a');
        link.href = pdf;
        link.download = 'HemantMedhsiaUpdatedResume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex min-h-screen flex-col items-center px-4 pb-24">
            {/* Toolbar / hero card */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="gradient-border mb-8 w-full max-w-3xl overflow-hidden rounded-3xl"
            >
                <div className="glass flex flex-col items-center gap-6 rounded-3xl p-6 text-center md:flex-row md:items-center md:justify-between md:p-8 md:text-left">
                    <div>
                        <Badge icon={<FileText className="h-4 w-4 text-violet-300" />} className="mb-4">
                            One-page snapshot
                        </Badge>
                        <h3 className="text-xl font-bold text-white md:text-2xl">
                            Grab the full story{" "}
                            <GradientText variant="animated">as a PDF</GradientText>
                        </h3>
                        <p className="mt-2 max-w-md text-sm text-gray-400">
                            Roles, stack and shipped work — recruiter-ready and always
                            up to date.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                        <MagneticButton
                            onClick={handleDownloadResume}
                            className="shine inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 via-violet-500 to-pink-500 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-500/25"
                        >
                            Download
                            <Download className="h-4 w-4" />
                        </MagneticButton>
                        <a
                            href={pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold tracking-wide text-gray-200 transition-colors hover:text-white"
                        >
                            Open
                            <ExternalLink className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </motion.div>

            {/* Stat chips */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="mb-12 flex flex-wrap items-center justify-center gap-3"
            >
                {stats.map((s) => (
                    <div
                        key={s.label}
                        className="chip-sheen rounded-full px-5 py-2 text-center"
                    >
                        <span className="text-sm font-bold text-white">{s.value}</span>
                        <span className="ml-2 text-xs uppercase tracking-widest text-gray-400">
                            {s.label}
                        </span>
                    </div>
                ))}
            </motion.div>

            {/* Framed PDF viewer */}
            <div
                ref={setContainerRef}
                className="gradient-border w-full max-w-4xl overflow-hidden rounded-3xl"
            >
                <div className="glass rounded-3xl p-3 md:p-6">
                    <Document
                        file={file}
                        onLoadSuccess={onDocumentLoadSuccess}
                        options={options}
                        loading={
                            <div className="flex h-64 items-center justify-center">
                                <span className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-teal-300" />
                            </div>
                        }
                        className="flex w-full flex-col items-center gap-8"
                    >
                        {Array.from(new Array(numPages), (_el, index) => (
                            <div
                                key={`page_wrapper_${index}`}
                                className="group relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 transition-transform duration-300 ease-in-out hover:scale-[1.01]"
                            >
                                <Page
                                    pageNumber={index + 1}
                                    width={containerWidth ? Math.min(containerWidth - 48, maxWidth) : maxWidth}
                                    className="rounded-2xl"
                                />
                                <span className="chip-sheen absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-gray-200">
                                    Page {index + 1}
                                </span>
                            </div>
                        ))}
                    </Document>
                </div>
            </div>
        </div>
    );
}
