export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  // Прямая ссылка на последний релиз. 
  // Важно: в Releases файл должен всегда называться SubVox-Setup.exe
  const href = "https://github.com/Ronxol-Maggot/subvox-web/releases/latest/download/SubVox-Setup.exe";

  return (
    <a id="download" href={href} className={className}>
      {children}
    </a>
  );
}
