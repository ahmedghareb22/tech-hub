import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function Community() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { data: articles, isLoading } = trpc.articles.list.useQuery({ limit: 50 });

  const communityArticles = articles?.filter((a) => a.isCommunity) || [];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-4">{t("nav.community")}</h1>
              <p className="text-lg text-muted-foreground">
                Share your knowledge and learn from other developers
              </p>
            </div>
            {user ? (
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Write Article
              </Button>
            ) : (
              <Button asChild>
                <a href={getLoginUrl()}>Login to Write</a>
              </Button>
            )}
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : communityArticles.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
              className="space-y-4"
            >
              {communityArticles.map((article) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-6 hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {article.authorName}
                          </span>
                          <span>{article.readTime} min read</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No community articles yet. Be the first to share!</p>
              {user ? (
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Write First Article
                </Button>
              ) : (
                <Button asChild>
                  <a href={getLoginUrl()}>Login to Write</a>
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
