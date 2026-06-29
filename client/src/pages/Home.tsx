import { useLanguage } from "@/contexts/LanguageContext";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, ArrowRight, Sparkles, BookOpen, Zap, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  const { t, dir } = useLanguage();
  const { data: featuredArticles, isLoading: articlesLoading } = trpc.articles.featured.useQuery({ limit: 3 });
  const { data: featuredVideos, isLoading: videosLoading } = trpc.videos.featured.useQuery({ limit: 3 });
  const { data: recommendations, isLoading: recsLoading } = trpc.recommendations.list.useQuery({ limit: 6 });
  const { data: roadmaps, isLoading: roadmapsLoading } = trpc.roadmaps.list.useQuery({ limit: 4 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-pink-600/10 -z-10"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl -z-10 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-600/20 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: "1s" }}></div>

        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/10 border border-purple-600/20 mb-6">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-600">{t("home.hero.subtitle")}</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              {t("home.hero.title")}
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {t("home.hero.subtitle")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/recommendations">
                <a className="btn-primary">
                  {t("nav.recommendations")} <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Link>
              <Link href="/roadmaps">
                <a className="btn-secondary">
                  {t("nav.roadmaps")} <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-card/50">
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {[
              { icon: BookOpen, title: "Curated Content", desc: "Hand-picked resources for every tech path" },
              { icon: Zap, title: "AI-Powered Chat", desc: "Get instant recommendations and guidance" },
              { icon: Users, title: "Community Driven", desc: "Learn from and share with other developers" },
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVariants}>
                <Card className="p-6 hover:shadow-lg transition-all duration-300 h-full">
                  <feature.icon className="w-12 h-12 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Content */}
      {(featuredArticles?.length || featuredVideos?.length) && (
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">{t("home.featured")}</h2>
                <Link href="/articles">
                  <a className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2">
                    View All <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>

              {articlesLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  {featuredArticles?.map((article, i) => (
                    <motion.div key={article.id} variants={itemVariants}>
                      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col group">
                        {article.coverImage && (
                          <div className="h-40 bg-gradient-to-br from-purple-600/20 to-pink-600/20 overflow-hidden">
                            <img
                              src={article.coverImage}
                              alt={article.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex gap-2 mb-3">
                            {article.tags?.slice(0, 2).map((tag) => (
                              <span key={tag} className="text-xs px-2 py-1 rounded-full bg-purple-600/10 text-purple-600">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{article.title}</h3>
                          <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">{article.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{article.readTime} min read</span>
                            <span>{article.viewCount} views</span>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Recommendations Section */}
      {recommendations?.length && (
        <section className="py-16 md:py-24 bg-card/50">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">{t("home.recommendations")}</h2>
                <Link href="/recommendations">
                  <a className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2">
                    View All <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>

              {recsLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  {recommendations?.slice(0, 6).map((rec, i) => (
                    <motion.div key={rec.id} variants={itemVariants}>
                      <Card className="p-6 hover:shadow-lg transition-all duration-300 h-full flex flex-col group">
                        {rec.imageUrl && (
                          <div className="h-32 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-lg mb-4 overflow-hidden">
                            <img
                              src={rec.imageUrl}
                              alt={rec.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{rec.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-2">{rec.description}</p>
                        <div className="flex gap-2 flex-wrap">
                          <span className="text-xs px-2 py-1 rounded-full bg-blue-600/10 text-blue-600">{rec.type}</span>
                          <span className="text-xs px-2 py-1 rounded-full bg-green-600/10 text-green-600">{rec.level}</span>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Roadmaps Section */}
      {roadmaps?.length && (
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">{t("home.roadmaps")}</h2>
                <Link href="/roadmaps">
                  <a className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2">
                    View All <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>

              {roadmapsLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {roadmaps?.map((roadmap, i) => (
                    <motion.div key={roadmap.id} variants={itemVariants}>
                      <Link href={`/roadmaps/${roadmap.slug}`}>
                        <a className="block">
                          <Card className="p-6 hover:shadow-lg transition-all duration-300 h-full cursor-pointer group">
                            <div
                              className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform"
                              style={{ backgroundColor: roadmap.color || "#667eea" }}
                            >
                              {roadmap.icon || "🚀"}
                            </div>
                            <h3 className="font-semibold text-lg mb-2">{roadmap.title}</h3>
                            <p className="text-muted-foreground text-sm line-clamp-2">{roadmap.description}</p>
                          </Card>
                        </a>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-purple-600/10 to-pink-600/10 border-t border-border">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to level up your tech skills?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start with our AI-powered recommendations and interactive learning paths.
            </p>
            <Link href="/chat">
              <a className="btn-primary inline-flex">
                Chat with AI Assistant <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
