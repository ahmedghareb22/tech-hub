import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Roadmaps() {
  const { t } = useLanguage();
  const { data: roadmaps, isLoading } = trpc.roadmaps.list.useQuery({ limit: 20 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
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
          <h1 className="text-4xl font-bold mb-4">{t("nav.roadmaps")}</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Interactive learning paths for different tech specializations
          </p>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : roadmaps && roadmaps.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {roadmaps.map((roadmap) => (
                <motion.div key={roadmap.id} variants={itemVariants}>
                  <Link href={`/roadmaps/${roadmap.slug}`}>
                    <span className="block">
                      <Card className="p-8 hover:shadow-lg transition-all duration-300 h-full cursor-pointer group">
                        <div
                          className="w-16 h-16 rounded-lg mb-4 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: roadmap.color || "#667eea" }}
                        >
                          {roadmap.icon || "🚀"}
                        </div>
                        <h3 className="font-semibold text-xl mb-2">{roadmap.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-3">{roadmap.description}</p>
                        <div className="flex items-center text-purple-600 font-medium">
                          Start Learning <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                      </Card>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No roadmaps available yet.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
