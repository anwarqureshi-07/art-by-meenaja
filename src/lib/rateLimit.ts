import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Safely initialize Upstash Redis client
const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

let redis: Redis | null = null;

if (redisUrl && redisToken) {
  redis = new Redis({
    url: redisUrl,
    token: redisToken,
  });
} else {
  console.warn("Upstash Redis variables are missing. Rate limiting will be bypassed.");
}

// 1. Offer Submission Limit: 3 per IP per hour
export const offerRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, "1 h"),
      analytics: true,
      prefix: "ratelimit:offer",
    })
  : null;

// 2. Reflection Submission Limit: 10 per IP per day
export const reflectionRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "1 d"),
      analytics: true,
      prefix: "ratelimit:reflection",
    })
  : null;

// 3. Contact Form Limit: 5 per IP per day
export const contactRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "1 d"),
      analytics: true,
      prefix: "ratelimit:contact",
    })
  : null;

// 4. Newsletter Signup Limit: 5 per IP per day
export const newsletterRateLimit = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "1 d"),
      analytics: true,
      prefix: "ratelimit:newsletter",
    })
  : null;

/**
 * Checks the rate limit for a specific identifier (typically IP)
 * Returns { success: boolean, limit: number, remaining: number, reset: number }
 */
export async function checkRateLimit(
  limiter: Ratelimit | null,
  identifier: string
) {
  if (!limiter) {
    // If Redis is not configured, bypass rate limiting
    return { success: true, limit: 0, remaining: 1, reset: 0 };
  }

  try {
    const result = await limiter.limit(identifier);
    return {
      success: result.success,
      limit: result.limit,
      remaining: result.remaining,
      reset: result.reset,
    };
  } catch (error) {
    console.error("Rate limiting check failed:", error);
    // On cache failure, allow requests to prevent blocking users
    return { success: true, limit: 0, remaining: 1, reset: 0 };
  }
}
