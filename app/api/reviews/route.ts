import { NextResponse } from 'next/server';

export async function GET() {
  // 1. Puxando as chaves com verificação de segurança
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.CLINIC_PLACE_ID;

  // Debug rápido: Isso aparece no terminal do VS Code se as chaves sumirem
  if (!apiKey || !placeId) {
    console.error("ERRO: Variáveis de ambiente não encontradas no .env.local");
    return NextResponse.json({ error: 'Configuração incompleta no servidor.' }, { status: 500 });
  }

  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=reviews&language=pt-BR&key=${apiKey}`;

  try {
    // 2. Chamada ao Google com timeout/cache zero para teste
    const response = await fetch(url, {
      next: { revalidate: 86400 },
      headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
      throw new Error(`Google API respondeu com status: ${response.status}`);
    }

    const data = await response.json();

    // 3. Verificação profunda dos dados recebidos
    if (data.status !== "OK") {
      console.error("RESPOSTA GOOGLE ERROR:", data.status, data.error_message || "");
      return NextResponse.json({ error: `Google API Error: ${data.status}` }, { status: 400 });
    }

    if (!data.result?.reviews || data.result.reviews.length === 0) {
      return NextResponse.json({ error: 'Nenhuma avaliação encontrada para este local.' }, { status: 404 });
    }

    // 4. Mapeamento dos dados com Fallbacks
    const validReviews = data.result.reviews
      .filter((review: any) => review.rating >= 4) // Mantemos nota 4 e 5
      .map((review: any) => {
        // Se o texto for vazio ou apenas espaços, usamos o elogio padrão
        const cleanText = review.text?.trim();
        
        return {
          id: review.time,
          name: review.author_name || "Paciente",
          shortText: cleanText 
            ? (cleanText.length > 180 ? cleanText.substring(0, 180) + '...' : cleanText)
            : "Atendimento de excelência e profissionalismo impecável! Recomendo com certeza.",
        };
      })
      .slice(0, 5);

    return NextResponse.json(validReviews);

  } catch (error: any) {
    // Esse log no terminal é o seu melhor amigo agora
    console.error('--- ERRO CRÍTICO NA API ---');
    console.error('Mensagem:', error.message);
    
    return NextResponse.json({ 
      error: 'Falha interna no servidor', 
      details: error.message 
    }, { status: 500 });
  }
}