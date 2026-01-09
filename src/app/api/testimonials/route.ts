
import { NextRequest, NextResponse } from 'next/server';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxVNGeSWkTnmoOdtsw6QoNYe9555JeTDO_Be1KJ9C7zfU-62Ya0xwQPzOZyfEjd5w4y/exec';

export async function GET(request: NextRequest) {
  const traceId = `GET-${Date.now()}`;
  console.log(`[${traceId}] Proxying GET request to Google Script...`);

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'follow', // Explicitly follow redirects
    });

    console.log(`[${traceId}] Google Script response status:`, response.status, response.statusText);
    console.log(`[${traceId}] Google Script response headers:`, JSON.stringify(Object.fromEntries(response.headers.entries())));


    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[${traceId}] Google Script GET failed. Response text:`, errorText);
      return NextResponse.json({ ok: false, error: `Google Script GET failed: ${errorText}` }, { status: response.status });
    }

    const text = await response.text();
    try {
      const data = JSON.parse(text);
      return NextResponse.json(data);
    } catch(e) {
      console.error(`[${traceId}] Failed to parse JSON. Raw response from Google Script:`, text);
      return NextResponse.json({ ok: false, error: "Failed to parse JSON from Google Script." }, { status: 500 });
    }

  } catch (error: any) {
    console.error(`[${traceId}] Proxy GET error:`, error.message);
    return NextResponse.json({ ok: false, error: `Proxy GET error: ${error.message}` }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
    const traceId = `POST-${Date.now()}`;
    console.log(`[${traceId}] Proxying POST request to Google Script...`);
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
      redirect: 'follow', // Explicitly follow redirects
    });

    console.log(`[${traceId}] Google Script response status:`, response.status, response.statusText);
    console.log(`[${traceId}] Google Script response headers:`, JSON.stringify(Object.fromEntries(response.headers.entries())));

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[${traceId}] Google Script POST failed. Response text:`, errorText);
      return NextResponse.json({ ok: false, error: `Google Script POST failed: ${errorText}` }, { status: response.status });
    }
    
    const text = await response.text();
    try {
        const data = JSON.parse(text);
        return NextResponse.json(data);
    } catch(e) {
        console.error(`[${traceId}] Failed to parse JSON. Raw response from Google Script:`, text);
        return NextResponse.json({ ok: false, error: "Failed to parse JSON from Google Script." }, { status: 500 });
    }

  } catch (error: any) {
    console.error(`[${traceId}] Proxy POST error:`, error.message);
    return NextResponse.