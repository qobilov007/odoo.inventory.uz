const headers = {
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Origin': '*',
  'Content-Type': 'application/json',
};

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || '-1002986792808';

  if (!token) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Telegram token is not configured' }),
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const comment = String(body.comment || '').trim() || '-';

    if (!name || !phone) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Name and phone are required' }),
      };
    }

    const text = [
      'website: odoo.inventory.uz',
      '',
      '📩 Новая заявка с сайта:',
      `👤 Имя: ${name}`,
      `📞 Телефон: ${phone}`,
      `💬 Комментарий: ${comment}`,
    ].join('\n');

    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    if (!telegramResponse.ok) {
      const telegramError = await telegramResponse.text();
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: 'Telegram API error', detail: telegramError }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true }),
    };
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ error: 'Invalid request body' }),
    };
  }
}
