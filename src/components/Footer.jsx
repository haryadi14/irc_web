import { useState } from 'react';
import { BookOpen, Check, Flag } from 'lucide-react';

export default function Footer({ data }) {
  const [reportSubmitted, setReportSubmitted] = useState(false);

  if (!data) return null;

  return (
    <footer id="tentang" className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center border border-[#0F3D6E] bg-[#0F3D6E] text-white">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-tight">
                IRC — Research Communities Platform
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {data.brandDescription}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:col-span-7">
            {data.columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                  {column.title}
                </h2>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-600 transition-colors hover:text-[#0F3D6E]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {data.disclaimer && (
          <div className="mt-8 border border-slate-200 bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
            {data.disclaimer}
          </div>
        )}

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2">
            {data.legalLinks?.length > 0 && (
              <nav aria-label="Tautan legal" className="flex flex-wrap gap-x-5 gap-y-1.5">
                {data.legalLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-[#0F3D6E] hover:underline"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            )}
            <p className="text-xs text-slate-500">{data.copyright}</p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <button
              type="button"
              onClick={() => setReportSubmitted(true)}
              className={`inline-flex shrink-0 items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                reportSubmitted
                  ? 'border-[#0F3D6E] bg-[#0F3D6E] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0F3D6E] hover:text-[#0F3D6E]'
              }`}
            >
              {reportSubmitted ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{data.reportButtonLabel || 'Report content'}</span>
            </button>
            {reportSubmitted && data.reportSuccessMessage && (
              <p className="text-[11px] text-[#0F3D6E]" role="status">
                {data.reportSuccessMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
