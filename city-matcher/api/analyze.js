export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { image, mediaType } = req.body;
  if (!image || !mediaType) return res.status(400).json({ error: 'Faltan datos' });

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
            { type: 'text', text: 'Esta es una imagen de un juego de ciudades. Extrae TODAS las ciudades visibles con: ID (número antes del nombre, puede tener #), Nombre, Población (número grande), Edificios (columna Edif o similar, número pequeño). Responde SOLO con JSON válido sin texto adicional ni backticks. Formato: [{"id":"#123","name":"Nombre","pop":12345,"edif":80}]. Población como número entero sin puntos ni comas.' }
          ]
        }]
      })
    });

    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });
    const text = data.content.map(i => i.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const cities = JSON.parse(clean);
    return res.status(200).json({ cities });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
