import { NextRequest, NextResponse } from 'next/server';
import { calculateScorecard, type ScorecardInput } from '@/lib/calculators/scorecard';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const baseValuation = parseFloat(body.baseValuation);
    if (isNaN(baseValuation)) {
      return NextResponse.json(
        { error: 'Base valuation must be a valid number.' },
        { status: 400 }
      );
    }

    // Validate factors
    if (!Array.isArray(body.factors) || body.factors.length === 0) {
      return NextResponse.json(
        { error: 'At least one scored factor is required.' },
        { status: 400 }
      );
    }

    const input: ScorecardInput = {
      baseValuation,
      factors: body.factors.map(
        (f: { id: string; name: string; weight: number; rating: number }) => ({
          id: f.id,
          name: f.name,
          weight: parseFloat(String(f.weight)),
          rating: parseInt(String(f.rating), 10),
        })
      ),
    };

    const result = calculateScorecard(input);

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Calculation failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
