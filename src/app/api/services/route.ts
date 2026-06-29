import { NextResponse } from 'next/server';
import { servicesData } from '@/utils/mockData';

export async function GET() {
  return NextResponse.json(servicesData);
}
