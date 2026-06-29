import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Download, SlidersHorizontal } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SEOHead from "@/components/SEOHead";
import FileCard from "@/components/FileCard";
import { getFiles } from "@/lib/storage";

export default function Downloads() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "name">("newest");
  const files = getFiles();

  const filtered = useMemo(() => {
    let result = [...files];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case "popular":
        result.sort((a, b) => b.downloadCount - a.downloadCount);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "newest":
      default:
        result.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    return result;
  }, [files, search, sortBy]);

  return (
    <PageLayout>
      <SEOHead
        title="Загрузки — NedoHub"
        description="Скачивайте актуальные версии программ, утилит и конфигураций. Удобный поиск, сортировка и красивые карточки файлов."
        keywords="загрузки, скачать, софт, программы, версии"
      />

      <section className="relative grid-bg px-5 py-16 sm:py-24">
        <div className="glow animate-pulse-glow left-1/4 top-0 h-[400px] w-[400px]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            <h1 className="title-gradient mb-4">Центр загрузок</h1>
            <p className="mx-auto max-w-2xl text-lg text-[#a0a0a0]">
              Все файлы с автоматическим отображением версий, размера и даты обновления.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10 flex flex-col gap-4 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск по названию, описанию или тегам..."
                className="input-field !pl-11"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#555]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="input-field !pl-11 pr-10 appearance-none"
              >
                <option value="newest">Сначала новые</option>
                <option value="popular">По популярности</option>
                <option value="name">По названию</option>
              </select>
            </div>
          </motion.div>

          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((file, i) => (
                <FileCard key={file.id} file={file} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="card-base border-gradient flex flex-col items-center justify-center p-16 text-center"
            >
              <Download className="mb-4 h-12 w-12 text-[#333]" />
              <h3 className="mb-2 text-xl font-semibold text-white">Файлы не найдены</h3>
              <p className="max-w-sm text-[#555]">
                Попробуйте изменить запрос поиска или дождитесь публикации новых релизов.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
