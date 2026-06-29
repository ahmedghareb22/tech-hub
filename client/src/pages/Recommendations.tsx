import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, ExternalLink, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const SPECIALIZATIONS = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "devops", label: "DevOps" },
  { id: "ai", label: "AI & ML" },
  { id: "mobile", label: "Mobile" },
  { id: "security", label: "Security" },
  { id: "data", label: "Data Science" },
];

const LEVELS = [
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
];

export default function Recommendations() {
  const { t } = useLanguage();
  const [selectedSpec, setSelectedSpec] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("");

  const { data: recommendations, isLoading } = trpc.recommendations.list.useQuery({
    specialization: selectedSpec || undefined,
    level: selectedLevel || undefined,
    limit: 50,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4">{t("nav.recommendations")}</h1>
            <p className="text-lg text-muted-foreground">
              Curated tools, libraries, courses, and best practices for every tech path
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5" />
              <span className="font-semibold">Filter by</span>
            </div>

            {/* Specialization Filter */}
            <div>
              <p className="text-sm font-medium mb-3">Specialization</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedSpec === "" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSpec("")}
                >
                  All
                </Button>
                {SPECIALIZATIONS.map((spec) => (
                  <Button
                    key={spec.id}
                    variant={selectedSpec === spec.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSpec(spec.id)}
                  >
                    {spec.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Level Filter */}
            <div>
              <p className="text-sm font-medium mb-3">Level</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedLevel === "" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLevel("")}
                >
                  All
                </Button>
                {LEVELS.map((level) => (
                  <Button
                    key={level.id}
                    variant={selectedLevel === level.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedLevel(level.id)}
                  >
                    {level.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : recommendations && recommendations.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {recommendations.map((rec) => (
                <motion.div key={rec.id} variants={itemVariants}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col group">
                    {rec.imageUrl && (
                      <div className="h-40 bg-gradient-to-br from-purple-600/20 to-pink-600/20 overflow-hidden">
                        <img
                          src={rec.imageUrl}
                          alt={rec.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex gap-2 mb-3 flex-wrap">
                        <Badge variant="secondary">{rec.type}</Badge>
                        <Badge variant="outline">{rec.level}</Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{rec.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
                        {rec.description}
                      </p>
                      {rec.url && (
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="w-full gap-2"
                        >
                          <a href={rec.url} target="_blank" rel="noopener noreferrer">
                            Visit <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No recommendations found. Try adjusting your filters.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
