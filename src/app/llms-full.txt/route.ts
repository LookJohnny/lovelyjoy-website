import { renderGeoText } from '@/data/geo-profile';

export const dynamic = 'force-static';

export function GET() {
  return new Response(renderGeoText('en', true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
