import { NextResponse } from 'next/server';
import { connectDatabase, isDatabaseConnected } from '@/lib/db';

export async function GET() {
  try {
    await connectDatabase();
    return NextResponse.json(
      {
        success: true,
        service: 'Rana Scrap Buyer Dammam API',
        database: isDatabaseConnected() ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        service: 'Rana Scrap Buyer Dammam API',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
