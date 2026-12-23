export type CertificateFormat = "pdf" | "png" | "jpg";

export const CERTIFICATE_FORMATS: { value: CertificateFormat; label: string; hint: string }[] = [
  { value: "pdf", label: "PDF", hint: "Best for printing - A4 landscape, sharp at any size" },
  { value: "png", label: "PNG", hint: "High resolution image, 300 DPI" },
  { value: "jpg", label: "JPG", hint: "Smaller image, 300 DPI" },
];

// Resolution for the on-screen preview. The download itself always uses the
// server's configured print resolution; asking for 300 DPI here would pull a
// 3508px image into the page for no visible benefit.
const PREVIEW_DPI = 150;

const base = () => import.meta.env.VITE_API_URL.replace(/\/$/, "");

export const certificateFileUrl = (
  id: string,
  format: CertificateFormat,
  options: { dpi?: number; inline?: boolean } = {}
) => {
  const params = new URLSearchParams({ format });
  if (options.dpi) params.set("dpi", String(options.dpi));
  if (options.inline) params.set("inline", "1");

  return `${base()}/bootcamp/certificate/${id}/download?${params}`;
};

export const certificatePreviewUrl = (id: string) =>
  certificateFileUrl(id, "png", { dpi: PREVIEW_DPI, inline: true });

export const downloadCertificate = (id: string, format: CertificateFormat) => {
  // The endpoint responds with Content-Disposition: attachment, so navigating
  // to it downloads the file under the server's filename without pulling the
  // bytes through JavaScript first.
  const link = document.createElement("a");
  link.href = certificateFileUrl(id, format);
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
};
