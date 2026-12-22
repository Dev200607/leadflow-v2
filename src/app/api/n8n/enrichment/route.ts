import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret
    const secret = request.headers.get('x-webhook-secret');
    const expectedSecret = process.env.N8N_WEBHOOK_SECRET;

    if (secret !== expectedSecret) {
      return NextResponse.json({ error: 'Invalid webhook secret' }, { status: 401 });
    }

    const body = await request.json();
    const { lead_id, enrichment_data, score } = body;

    if (!lead_id) {
      return NextResponse.json({ error: 'lead_id is required' }, { status: 400 });
    }

    const supabase = await createServiceClient();

    // Determine status based on score
    let status: string;
    if (score >= 70) status = 'qualified';
    else if (score >= 40) status = 'enriched';
    else status = 'enriched';

    // Update lead with enrichment data
    const { data, error } = await supabase
      .from('leads')
      .update({
        enrichment_data,
        score,
        status,
        enriched_at: new Date().toISOString(),
      })
      .eq('id', lead_id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ success: true, lead: data });
  } catch (error) {
    console.error('Enrichment webhook error:', error);
    return NextResponse.json(
      { error: 'Failed to process enrichment' },
      { status: 500 }
    );
  }
}