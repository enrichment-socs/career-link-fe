import { useState } from "react";
import { Download } from "lucide-react";
import { format } from "date-fns";
import { BootcampTypeTag } from "~/components/bootcamp/bootcamp-type-tag";
import { BootcampMethodTag } from "~/components/bootcamp/bootcamp-method-tag";
import CertificateCard from "~/components/certificate/certificate";
import { Button } from "~/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  CERTIFICATE_FORMATS,
  downloadCertificate,
  type CertificateFormat,
} from "~/features/certificates/api/certificate-file";
import type { Certificate } from "~/types/api";

interface Props {
  certificate: Certificate;
}

export const CertificatePreview = ({ certificate }: Props) => {
  const [selected, setSelected] = useState<CertificateFormat>("pdf");

  const hint = CERTIFICATE_FORMATS.find((f) => f.value === selected)?.hint;

  return (
    <div className={"flex flex-col gap-y-3 w-4/5 p-5"}>
      <h4 className={"text-[var(--primary)] text-3xl font-semibold"}>
        {certificate.bootcamp.name}
      </h4>
      <div className={"flex gap-x-2 items-center"}>
        <BootcampTypeTag type={certificate.bootcamp.type.name} />
        <BootcampMethodTag type={certificate.bootcamp.category.name} />
      </div>

      <div className={"flex justify-between items-center gap-4 mr-4 flex-wrap"}>
        <h4 className={"text-xl font-semibold"}>
          Claimed on {format(certificate.created_at, "MM/dd/yyyy")}
        </h4>

        <div className="flex items-end gap-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="certificate-format" className="text-sm text-muted-foreground">
              Format
            </label>
            <Select
              value={selected}
              onValueChange={(value) => setSelected(value as CertificateFormat)}
            >
              <SelectTrigger id="certificate-format" className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CERTIFICATE_FORMATS.map((f) => (
                  <SelectItem key={f.value} value={f.value}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={() => downloadCertificate(certificate.id, selected)}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      {hint && <p className="text-sm text-muted-foreground -mt-1">{hint}</p>}

      <CertificateCard certificate={certificate} />
    </div>
  );
};
