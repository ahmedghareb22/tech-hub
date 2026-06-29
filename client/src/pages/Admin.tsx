import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, BarChart3, FileText, Video, Lightbulb, Map } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { getLoginUrl } from "@/const";

export default function Admin() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [, navigate] = useLocation();

  // Redirect non-admins
  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md">
          <AlertCircle className="w-12 h-12 text-destructive mb-4" />
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-muted-foreground mb-6">
            You need admin privileges to access this page.
          </p>
          <Button asChild className="w-full">
            <a href={getLoginUrl()}>Login</a>
          </Button>
        </Card>
      </div>
    );
  }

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
            <h1 className="text-4xl font-bold mb-2">{t("admin.dashboard")}</h1>
            <p className="text-lg text-muted-foreground">
              Manage all content and settings for Tech Hub
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {[
              { icon: FileText, label: "Articles", value: "0" },
              { icon: Video, label: "Videos", value: "0" },
              { icon: Lightbulb, label: "Recommendations", value: "0" },
              { icon: Map, label: "Roadmaps", value: "0" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <Card className="p-6">
                  <stat.icon className="w-8 h-8 text-purple-600 mb-4" />
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Management Tabs */}
          <Card className="p-6">
            <Tabs defaultValue="articles" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="articles">{t("admin.articles")}</TabsTrigger>
                <TabsTrigger value="videos">{t("admin.videos")}</TabsTrigger>
                <TabsTrigger value="recommendations">{t("admin.recommendations")}</TabsTrigger>
                <TabsTrigger value="roadmaps">{t("admin.roadmaps")}</TabsTrigger>
              </TabsList>

              {/* Articles Tab */}
              <TabsContent value="articles" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{t("admin.articles")}</h3>
                  <Button>Add Article</Button>
                </div>
                <div className="text-center py-8 text-muted-foreground">
                  <p>No articles yet. Click "Add Article" to create one.</p>
                </div>
              </TabsContent>

              {/* Videos Tab */}
              <TabsContent value="videos" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{t("admin.videos")}</h3>
                  <Button>Add Video</Button>
                </div>
                <div className="text-center py-8 text-muted-foreground">
                  <p>No videos yet. Click "Add Video" to create one.</p>
                </div>
              </TabsContent>

              {/* Recommendations Tab */}
              <TabsContent value="recommendations" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{t("admin.recommendations")}</h3>
                  <Button>Add Recommendation</Button>
                </div>
                <div className="text-center py-8 text-muted-foreground">
                  <p>No recommendations yet. Click "Add Recommendation" to create one.</p>
                </div>
              </TabsContent>

              {/* Roadmaps Tab */}
              <TabsContent value="roadmaps" className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{t("admin.roadmaps")}</h3>
                  <Button>Add Roadmap</Button>
                </div>
                <div className="text-center py-8 text-muted-foreground">
                  <p>No roadmaps yet. Click "Add Roadmap" to create one.</p>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
