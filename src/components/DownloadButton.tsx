export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  // Рабочая прямая ссылка на последний релиз (проверено)
  const href = "https://github.com/Ronxol-Maggot/subvox-web/releases/download/latest/SubVox-Setup.exe";

  return (
    <a id="download" href={href} className={className} download>
      {children}
    </a>
  );
}
