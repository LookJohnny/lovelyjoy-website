import { certifications } from "@/data/certifications";
import { FileText, FileCheck2, ExternalLink } from "lucide-react";

// SSR-rendered certification trust module. Shows issuer / scope / market for
// every standard, and surfaces certificate number, validity, PDF and verify
// link ONLY when the business has supplied them (see src/data/certifications.ts).
// Missing records must not turn into a promise that a certificate exists.
export default function CertificationVerification({ locale }: { locale: string }) {
  const isZh = locale === "zh";

  return (
    <div className="mx-auto max-w-4xl" data-document-verification>
      <p className="mb-5 text-sm leading-relaxed text-brown-light">
        {isZh ? '以下为标准与审核体系说明，不是本工厂或任一产品已获认证的证明。具体文件未公开时，需先确认是否具备适用于本项目的记录，再核对主体、型号、范围及日期。' : 'These are descriptions of standards and audit frameworks, not proof that this factory or any product is certified. Where specific records are not published, first confirm whether suitable records exist for your project, then verify the entity, model, scope and dates.'}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {certifications.map((c) => (
        <div key={c.id} className="rounded-2xl border border-brown/10 bg-white p-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-brand/10">
              <FileText className="h-5 w-5 text-sky-brand" />
            </span>
            <div>
              <h3 className="font-bold text-brown">{c.name}</h3>
              <p className="text-xs text-brown/50">{c.issuer}</p>
            </div>
          </div>

          <dl className="mt-4 space-y-1.5 text-sm">
            <div className="flex gap-2">
              <dt className="shrink-0 text-brown/50">{isZh ? "范围" : "Scope"}:</dt>
              <dd className="text-brown/80">{isZh ? c.scopeZh : c.scopeEn}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="shrink-0 text-brown/50">{isZh ? "市场" : "Market"}:</dt>
              <dd className="text-brown/80">{isZh ? c.marketZh : c.marketEn}</dd>
            </div>
            {c.certificateNumber && (
              <div className="flex gap-2">
                <dt className="shrink-0 text-brown/50">{isZh ? "文件编号" : "Record No."}:</dt>
                <dd className="font-mono text-brown/80">{c.certificateNumber}</dd>
              </div>
            )}
            {c.validUntil && (
              <div className="flex gap-2">
                <dt className="shrink-0 text-brown/50">{isZh ? "有效期至" : "Valid until"}:</dt>
                <dd className="text-brown/80">{c.validUntil}</dd>
              </div>
            )}
          </dl>

          <div className="mt-3 flex flex-wrap gap-3 text-sm font-medium">
            {c.pdfUrl ? (
              <a href={c.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-brand hover:underline">
                <FileCheck2 className="h-4 w-4" /> {isZh ? "查看项目文件 (PDF)" : "View supporting document (PDF)"}
              </a>
            ) : (
              <span className="text-xs text-brown/70">{isZh ? "此处未公开具体文件下载；请先确认文件是否具备及适用范围。" : "No specific document download is published here; confirm availability and applicability first."}</span>
            )}
            {c.verifyUrl && (
              <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-brand hover:underline">
                <ExternalLink className="h-4 w-4" /> {isZh ? "在线核验" : "Verify online"}
              </a>
            )}
            {c.guidanceUrl && (
              <a href={c.guidanceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-brand hover:underline">
                <ExternalLink className="h-4 w-4" /> {isZh ? "官方说明（非工厂证书）" : "Official guidance (not a factory certificate)"}
              </a>
            )}
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}
