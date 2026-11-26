export default function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  // Официальный формат GitHub для скачивания ассета из последнего релиза
  const href = "https://github.com/Ronxol-Maggot/subvox-web/releases/latest/download/SubVox-Setup.exe";

  return (
    <a id="download" href={href} className={className}>
      {children}
    </a>
  );
}
