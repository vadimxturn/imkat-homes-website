// Runs before `payload migrate` on Vercel: stops with a clear message when DATABASE_URL cannot work there.
// Supabase's direct address (db.<project>.supabase.co) is IPv6 only, and Vercel's build and functions have no IPv6
// ("connect ENETUNREACH 2a05:..."). Use the Session pooler address instead (IPv4):
//   Supabase dashboard > the project > Connect > Session pooler
//   postgresql://postgres.<project>:<password>@aws-<n>-<region>.pooler.supabase.com:5432/postgres
// on this computer DATABASE_URL is in cms/.env (payload reads that file itself, plain node does not); Vercel has none
try {
  process.loadEnvFile(new URL('../.env', import.meta.url));
} catch {}
const raw = process.env.DATABASE_URL;
if (!raw) {
  console.error('DATABASE_URL is not set. Add it in the Vercel project (Settings > Environment Variables), for Production and Preview.');
  process.exit(1);
}
let url;
try {
  url = new URL(raw);
} catch {
  console.error('DATABASE_URL is not a valid address. If the password has @ # / ? or %, URL-encode it.');
  process.exit(1);
}
if (/^db\.[a-z0-9]+\.supabase\.co$/i.test(url.hostname)) {
  console.error(
    'DATABASE_URL uses Supabase\'s direct address (' + url.hostname + '), which is IPv6 only: Vercel cannot reach it.\n' +
      'Use the Session pooler address: Supabase > Connect > Session pooler, e.g.\n' +
      '  postgresql://postgres.<project>:<password>@aws-<n>-<region>.pooler.supabase.com:5432/postgres',
  );
  process.exit(1);
}
console.log(`DATABASE_URL: ${url.hostname}:${url.port || 5432}`);
