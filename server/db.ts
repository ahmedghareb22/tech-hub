import { eq, and, desc, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  articles,
  videos,
  recommendations,
  roadmaps,
  articleLikes,
  bookmarks,
  chatSessions,
  featuredContent,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── Articles ────────────────────────────────────────────────────────────────
export async function getPublishedArticles(limit = 10, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .where(eq(articles.isPublished, true))
    .orderBy(desc(articles.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function getFeaturedArticles(limit = 5) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(articles)
    .where(and(eq(articles.isPublished, true), eq(articles.isFeatured, true)))
    .orderBy(desc(articles.createdAt))
    .limit(limit);
}

export async function getArticleBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── Videos ──────────────────────────────────────────────────────────────────
export async function getPublishedVideos(limit = 10, offset = 0) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(videos)
    .where(eq(videos.isPublished, true))
    .orderBy(desc(videos.createdAt))
    .limit(limit)
    .offset(offset);
}

export async function getFeaturedVideos(limit = 5) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(videos)
    .where(and(eq(videos.isPublished, true), eq(videos.isFeatured, true)))
    .orderBy(desc(videos.createdAt))
    .limit(limit);
}

// ─── Recommendations ─────────────────────────────────────────────────────────
export async function getRecommendations(
  specialization?: string,
  level?: string,
  limit = 20,
  offset = 0
) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [eq(recommendations.isPublished, true)];

  if (specialization) {
    conditions.push(eq(recommendations.specialization, specialization as any));
  }
  if (level) {
    conditions.push(eq(recommendations.level, level as any));
  }

  return db
    .select()
    .from(recommendations)
    .where(and(...conditions))
    .orderBy(desc(recommendations.isFeatured), desc(recommendations.createdAt))
    .limit(limit)
    .offset(offset);
}

// ─── Roadmaps ─────────────────────────────────────────────────────────────────
export async function getPublishedRoadmaps(limit = 10) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(roadmaps)
    .where(eq(roadmaps.isPublished, true))
    .orderBy(asc(roadmaps.order), desc(roadmaps.createdAt))
    .limit(limit);
}

export async function getRoadmapBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(roadmaps)
    .where(eq(roadmaps.slug, slug))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ─── Featured Content ────────────────────────────────────────────────────────
export async function getFeaturedContent() {
  const db = await getDb();
  if (!db) return [];

  return db.select().from(featuredContent).orderBy(asc(featuredContent.position));
}

// ─── Chat Sessions ───────────────────────────────────────────────────────────
export async function getChatSession(sessionId: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(chatSessions)
    .where(eq(chatSessions.sessionId, sessionId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createChatSession(sessionId: string, userId?: number) {
  const db = await getDb();
  if (!db) return undefined;

  await db.insert(chatSessions).values({
    sessionId,
    userId,
    messages: [],
  });

  return getChatSession(sessionId);
}

export async function updateChatMessages(sessionId: string, messages: any[]) {
  const db = await getDb();
  if (!db) return;

  await db
    .update(chatSessions)
    .set({ messages, updatedAt: new Date() })
    .where(eq(chatSessions.sessionId, sessionId));
}
