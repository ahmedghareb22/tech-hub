import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import {
  getPublishedArticles,
  getFeaturedArticles,
  getArticleBySlug,
  getPublishedVideos,
  getFeaturedVideos,
  getRecommendations,
  getPublishedRoadmaps,
  getRoadmapBySlug,
  getChatSession,
  createChatSession,
  updateChatMessages,
  getDb,
} from "./db";
import { invokeLLM } from "./_core/llm";
import { nanoid } from "nanoid";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ─── Articles ────────────────────────────────────────────────────────────────
  articles: router({
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().default(10),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return getPublishedArticles(input.limit, input.offset);
      }),

    featured: publicProcedure
      .input(z.object({ limit: z.number().default(5) }))
      .query(async ({ input }) => {
        return getFeaturedArticles(input.limit);
      }),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return getArticleBySlug(input.slug);
      }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string(),
          titleAr: z.string().optional(),
          slug: z.string(),
          content: z.string(),
          contentAr: z.string().optional(),
          excerpt: z.string().optional(),
          excerptAr: z.string().optional(),
          category: z.string().optional(),
          tags: z.array(z.string()).default([]),
          coverImage: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });

        const { articles } = require("../drizzle/schema");
        await db.insert(articles).values({
          ...input,
          authorId: ctx.user.id,
          authorName: ctx.user.name,
          isCommunity: true,
          isPublished: false,
          isApproved: false,
        });

        return { success: true };
      }),
  }),

  // ─── Videos ──────────────────────────────────────────────────────────────────
  videos: router({
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().default(10),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return getPublishedVideos(input.limit, input.offset);
      }),

    featured: publicProcedure
      .input(z.object({ limit: z.number().default(5) }))
      .query(async ({ input }) => {
        return getFeaturedVideos(input.limit);
      }),
  }),

  // ─── Recommendations ─────────────────────────────────────────────────────────
  recommendations: router({
    list: publicProcedure
      .input(
        z.object({
          specialization: z.string().optional(),
          level: z.string().optional(),
          limit: z.number().default(20),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return getRecommendations(
          input.specialization,
          input.level,
          input.limit,
          input.offset
        );
      }),
  }),

  // ─── Roadmaps ──────────────────────────────────────────────────────────────────
  roadmaps: router({
    list: publicProcedure
      .input(z.object({ limit: z.number().default(10) }))
      .query(async ({ input }) => {
        return getPublishedRoadmaps(input.limit);
      }),

    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        return getRoadmapBySlug(input.slug);
      }),
  }),

  // ─── Chatbot ──────────────────────────────────────────────────────────────────
  chat: router({
    startSession: publicProcedure.mutation(async ({ ctx }) => {
      const sessionId = nanoid();
      const userId = ctx.user?.id;

      await createChatSession(sessionId, userId);

      return { sessionId };
    }),

    sendMessage: publicProcedure
      .input(
        z.object({
          sessionId: z.string(),
          message: z.string(),
          url: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const session = await getChatSession(input.sessionId);
        if (!session) {
          throw new TRPCError({ code: "NOT_FOUND" });
        }

        const messages = session.messages || [];

        let systemPrompt =
          "You are Tech Hub, a helpful AI assistant for programmers and tech professionals. You provide recommendations for tools, libraries, courses, and best practices. You are knowledgeable about Frontend, Backend, DevOps, AI, Mobile Development, Security, and Data Science. Respond in the same language as the user (Arabic or English).";

        if (input.url) {
          systemPrompt +=
            "\n\nThe user has shared a URL. If relevant, you can analyze and provide insights about it.";
        }

        const llmMessages = [
          { role: "system" as const, content: systemPrompt },
          ...messages.map((msg) => ({
            role: msg.role,
            content: msg.content,
          })),
          { role: "user" as const, content: input.message },
        ];

        try {
          const response = await invokeLLM({
            messages: llmMessages,
          });

          const assistantMessage =
            response.choices[0]?.message?.content || "I couldn't generate a response.";

          const updatedMessages = [
            ...messages,
            {
              role: "user",
              content: input.message,
              timestamp: Date.now(),
            },
            {
              role: "assistant",
              content: assistantMessage,
              timestamp: Date.now(),
            },
          ];

          await updateChatMessages(input.sessionId, updatedMessages);

          return {
            response: assistantMessage,
            sessionId: input.sessionId,
          };
        } catch (error) {
          console.error("LLM Error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to generate response",
          });
        }
      }),

    getHistory: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        const session = await getChatSession(input.sessionId);
        return session?.messages || [];
      }),
  }),
});

export type AppRouter = typeof appRouter;
