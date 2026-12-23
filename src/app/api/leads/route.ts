import { NextRequest, NextResponse } from 'next/server';
import { createClient, createServiceClient } from '@/lib/supabase/server';
import { leadFormSchema } from '@/lib/validations';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = leadFormSchema.parse(body);

    const supabase = await createServiceClient();

    // Insert lead into database
    const { data, error } = await supabase
      .from('leads')
      .insert({
        email: validatedData.email,
        first_name: validatedData.first_name,
        last_name: validatedData.last_name,
        company: validatedData.company || null,
        role: validatedData.role || null,
        phone: validatedData.phone || null,
        source: 'website',
        status: 'enriching',
      })
      .select()
      .single();

    if (error) {
      // Handle unique constraint violation (duplicate email)
      if (error.code === '23505') {
        return NextResponse.json(
          { error: 'A lead with this email already exists' },
          { status: 409 }
        );
      }
      throw error;
    }

    // Trigger n8n enrichment webhook
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    const n8nWebhookSecret = process.env.N8N_WEBHOOK_SECRET;

    if (n8nWebhookUrl && n8nWebhookSecret && data) {
      try {
        await fetch(n8nWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-webhook-secret': n8nWebhookSecret,
          },
          body: JSON.stringify({ lead_id: data.id }),
        });
      } catch (webhookError) {
        console.error('Failed to trigger n8n webhook:', webhookError);
        // Don't fail the request if webhook fails
      }
    }

    return NextResponse.json({ success: true, lead: data }, { status: 201 });
  } catch (error) {
    console.error('Lead creation error:', error);

    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation failed', details: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {const auth = await createClient();
const { data: { user } } = await auth.auth.getUser();
if (!user) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
    const supabase = await createServiceClient();
    const { searchParams } = new URL(request.url);

    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '25');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const minScore = searchParams.get('minScore');
    const maxScore = searchParams.get('maxScore');
    const sortField = searchParams.get('sortField') || 'created_at';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    let query = supabase
      .from('leads')
      .select('*', { count: 'exact' })
      .order(sortField, { ascending: sortOrder === 'asc' })
      .range((page - 1) * limit, page * limit - 1);

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }

    if (search) {
      query = query.or(`email.ilike.%${search}%,first_name.ilike.%${search}%,last_name.ilike.%${search}%,company.ilike.%${search}%`);
    }

    if (minScore) {
      query = query.gte('score', parseInt(minScore));
    }

    if (maxScore) {
      query = query.lte('score', parseInt(maxScore));
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return NextResponse.json({
      leads: data || [],
      total: count || 0,
      page,
      limit,
    });
  } catch (error) {
    console.error('Leads fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}