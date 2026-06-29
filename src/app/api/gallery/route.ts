import { NextResponse } from 'next/server';
import { galleryData } from '@/utils/mockData';

export async function GET() {
  return NextResponse.json(galleryData);
}
