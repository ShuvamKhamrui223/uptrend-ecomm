import { NextResponse } from 'next/server';
import { PRODUCTS, STORE_INFO } from '@/data/products';

interface ReservationRequestBody {
  customerName?: string;
  items?: Array<{ id: string; size: string; qty: number }>;
}

/**
 * Next.js 16 Route Handler for creating a 24-hour pay-in-store reservation hold.
 * Enforces the 10-item cap and calculates authoritative totals from server catalog data.
 */
export async function POST(request: Request) {
  let body: ReservationRequestBody;
  try {
    body = (await request.json()) as ReservationRequestBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const requestedItems = body.items ?? [];
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    return NextResponse.json(
      { error: 'At least one item is required to generate a pickup code.' },
      { status: 400 },
    );
  }

  let itemCount = 0;
  let total = 0;

  for (const entry of requestedItems) {
    const product = PRODUCTS.find((p) => p.id === entry.id);
    if (!product || !Number.isInteger(entry.qty) || entry.qty <= 0) {
      return NextResponse.json({ error: 'Invalid item in reservation request.' }, { status: 400 });
    }
    itemCount += entry.qty;
    total += product.price * entry.qty;
  }

  if (itemCount > STORE_INFO.maxReservationItems) {
    return NextResponse.json(
      { error: `Maximum ${STORE_INFO.maxReservationItems} items allowed per pickup code.` },
      { status: 422 },
    );
  }

  const code = `NW-${Math.floor(1000 + Math.random() * 9000)}`;
  const expiresAt = new Date(
    Date.now() + STORE_INFO.holdDurationHours * 60 * 60 * 1000,
  ).toISOString();

  return NextResponse.json(
    {
      code,
      customerName: body.customerName?.trim() || 'Alex Mercer',
      itemCount,
      total,
      storeLocation: STORE_INFO.shortAddress,
      expiresAt,
    },
    { status: 201 },
  );
}
