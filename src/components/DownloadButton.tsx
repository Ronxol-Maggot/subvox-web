export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  // Файл лежит в папке public/ и отдаётся прямо с сайта
  const href = "/SubVox-Setup.exe";

  return (
    <a id="download" href={href} className={className} download>
      {children}
    </a>
  );
}