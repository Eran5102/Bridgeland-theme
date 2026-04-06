import { NextRequest, NextResponse } from 'next/server';
import { calculateDCF, type DCFInput } from '@/lib/calculators/dcf';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const input: DCFInput = {
      initialCashFlow: parseFloat(body.initialCashFlow),
      growthRate: parseFloat(body.growthRate),
      discountRate: parseFloat(body.discountRate),
      terminalGrowthRate: parseFloat(body.terminalGrowthRate),
      projectionYears: parseInt(body.projectionYears, 10),
    };

    // Validate inputs
    if (
      isNaN(input.initialCashFlow) ||
      isNaN(input.growthRate) ||
      isNaN(input.discountRate) ||
      isNaN(input.terminalGrowthRate) ||
      isNaN(input.projectionYears)
    ) {
      return NextResponse.json(
        { error: 'All fields must be valid numbers.' },
        { status: 400 }
      );
    }

    const result = calculateDCF(input);

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Calculation failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
