import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { certificatePreviewUrl } from "~/features/certificates/api/certificate-file";
import type { Certificate } from "~/types/api";

interface Props {
  certificate: Certificate;
  onDelete?: (id: string) => void;
}

/*
 * The certificate is rendered by the backend from the official BINUS template,
 * so the preview shows that same image rather than re-creating the design in
 * CSS. One renderer means the preview and the downloaded file cannot drift.
 */
const CertificateCard = ({ certificate, onDelete }: Props) => {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div className="relative w-full" id="certificate">
      {/* A4 landscape, so the box keeps its shape while the image loads */}
      <div className="relative w-full overflow-hidden rounded-md border bg-white" style={{ aspectRatio: "11.694 / 8.264" }}>
        {state === "loading" && (
          <div className="absolute inset-0 animate-pulse bg-slate-100" />
        )}

        {state === "error" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-6 text-center">
            <p className="font-medium text-slate-700">Certificate preview unavailable</p>
            <p className="text-sm text-slate-500">
              The certificate could not be generated. Try again, or contact support if it persists.
            </p>
          </div>
        ) : (
          <img
            src={certificatePreviewUrl(certificate.id)}
            alt={`Certificate for ${certificate.user.name} - ${certificate.bootcamp.name}`}
            className="h-full w-full object-contain"
            onLoad={() => setState("ready")}
            onError={() => setState("error")}
          />
        )}
      </div>

      {onDelete && (
        <div className="absolute top-4 right-4">
          <Button variant="destructive" size="sm" onClick={() => onDelete(certificate.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Undo
          </Button>
        </div>
      )}
    </div>
  );
};

export default CertificateCard;
