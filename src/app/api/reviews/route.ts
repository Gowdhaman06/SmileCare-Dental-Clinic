import { NextResponse } from 'next/server';
import { reviewsData } from '@/utils/mockData';

export async function GET() {
  return NextResponse.json(reviewsData);
}
