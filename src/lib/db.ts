import { PrismaClient } from '@prisma/client'

// 个人主页未实际使用数据库，这里做安全降级处理：
// - 有 DATABASE_URL 时正常初始化
// - 无则返回 null，避免在 Vercel 等无 SQLite 环境报错
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | null | undefined
}

export const db =
  globalForPrisma.prisma ??
  (process.env.DATABASE_URL
    ? new PrismaClient({ log: ['query'] })
    : null)

if (process.env.NODE_ENV !== 'production' && process.env.DATABASE_URL) {
  globalForPrisma.prisma = db
}
