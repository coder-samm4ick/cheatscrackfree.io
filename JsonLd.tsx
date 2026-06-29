import { motion } from "framer-motion";
import { Download, Calendar, HardDrive, FileCode, Monitor, Smartphone, Archive, File } from "lucide-react";
import type { AppFile } from "@/types";
import { formatBytes, formatDate, formatNumber, getFileIconClass } from "@/lib/utils";
import { incrementDownloadCount } from "@/lib/storage";

interface FileCardProps {
  file: AppFile;
  index?: number;
}

const iconMap: Record<string, React.ElementType> = {
  windows: Monitor,
  apple: Monitor,
  archive: Archive,
  smartphone: Smartphone,
  file: File,
};

export default function FileCard({ file, index = 0 }: FileCardProps) {
  const iconKey = getFileIconClass(file);
  const Icon = iconMap[iconKey] || FileCode;

  const handleDownload = () => {
    incrementDownloadCount(file.id);
    if (file.dataUrl) {
      const link = document.createElement("a");
      link.href = file.dataUrl;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="card-base border-gradient shimmer group flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#477f0b]/10 text-[#69b715] transition-colors group-hover:bg-[#477f0b]/20">
          <Icon className="h-6 w-6" />
        </div>
        <span className="badge badge-green">v{file.version}</span>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-white" title={file.name}>
        {file.name}
      </h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-[#a0a0a0]">
        {file.description || "Описание отсутствует"}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {file.tags.map((tag) => (
          <span key={tag} className="rounded-md bg-white/[0.03] px-2 py-1 text-xs text-[#555]">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 text-xs text-[#555]">
        <div className="flex items-center gap-2">
          <HardDrive className="h-3.5 w-3.5" />
          <span>{formatBytes(file.size)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5" />
          <span>{formatDate(file.updatedAt)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Download className="h-3.5 w-3.5" />
          <span>{formatNumber(file.downloadCount)}</span>
        </div>
      </div>

      <button
        onClick={handleDownload}
        className="btn-primary w-full"
        disabled={!file.dataUrl}
      >
        <Download className="h-4 w-4" />
        {file.dataUrl ? "Скачать" : "Файл недоступен"}
      </button>
    </motion.div>
  );
}
