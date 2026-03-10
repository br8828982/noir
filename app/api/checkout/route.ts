import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const {
      items,
      customerDetails,
      shippingOption,
      subtotal,
      shippingCost,
      total,
    } = await req.json();

    // Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout`,
      customer_email: customerDetails.email,
      line_items: items.map((item: any) => ({
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.name,
            images: item.image ? [item.image] : [],
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: Math.round(shippingCost * 100),
              currency: 'inr',
            },
            display_name:
              shippingOption === 'free'
                ? 'Standard Shipping (5-7 days)'
                : shippingOption === 'express'
                  ? 'Express Shipping (2-3 days)'
                  : 'Overnight Shipping (next day)',
          },
        },
      ],
      billing_address_collection: 'auto',
      metadata: {
        firstName: customerDetails.firstName,
        lastName: customerDetails.lastName,
        phone: customerDetails.phone,
        address: customerDetails.address,
        city: customerDetails.city,
        postalCode: customerDetails.postalCode,
      },
    });

    return NextResponse.json({
      sessionUrl: session.url,
    });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}