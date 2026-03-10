import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === 'paid') {
      const supabase = await createClient();

      // Create order in database
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([
          {
            customer_email: session.customer_email,
            customer_first_name: session.metadata?.firstName,
            customer_last_name: session.metadata?.lastName,
            customer_phone: session.metadata?.phone,
            shipping_address: session.metadata?.address,
            shipping_city: session.metadata?.city,
            shipping_postal_code: session.metadata?.postalCode,
            status: 'paid',
            stripe_session_id: sessionId,
            total: (session.amount_total || 0) / 100,
          },
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      return NextResponse.json({
        success: true,
        order,
      });
    }

    return NextResponse.json(
      { error: 'Payment not completed' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}