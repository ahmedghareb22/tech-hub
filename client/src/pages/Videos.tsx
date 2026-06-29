import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Loader2, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function Videos() {
  const { t } = useLanguage();
  const { data: videos, isLoading } = trpc.videos.list.useQuery({ limit: 50 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-4">{t("nav.videos")}</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Video tutorials and tech talks from industry experts
          </p>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : videos && videos.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {videos.map((video) => (
                <motion.div key={video.id} variants={itemVariants}>
                  <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer" className="block">
                    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full group cursor-pointer">
                      <div className="relative h-40 bg-gradient-to-br from-purple-600/20 to-pink-600/20 overflow-hidden">
                        {video.thumbnailUrl && (
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                          <Play className="w-12 h-12 text-white fill-white" />
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg line-clamp-2 mb-2">{video.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">{video.description}</p>
                      </div>
                    </Card>
                  </a>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No videos available yet.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
