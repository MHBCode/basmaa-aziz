import { NextRequest, NextResponse } from 'next/server';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxVNGeSWkTnmoOdtsw6QoNYe9555JeTDO_Be1KJ9C7zfU-62Ya0xwQPzOZyfEjd5w4y/exec';

export async function GET(request: NextRequest) {
  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ ok: false, error: `Google Script GET failed: ${errorText}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: `Proxy GET error: ${error.message}` }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get('X-Api-Key');
    const body = await request.json();

    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': apiKey || '',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({ ok: false, error: `Google Script POST failed: ${errorText}` }, { status: response.status });
    }
    
    const data = await response.json();
    return NextResponse.json(data);

  } catch (error: any) {
    return NextResponse.json({ ok: false, error: `Proxy POST error: ${error.message}` }, { status: 500 });
  }
}
