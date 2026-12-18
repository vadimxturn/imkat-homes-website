/** Whether DATABASE_URL is a database on this computer */
export const isLocalDb = (url = process.env.DATABASE_URL || ''): boolean => /(?:@|\/\/)(?:localhost|127\.0\.0\.1|\[::1\])[:/]/.test(url);
