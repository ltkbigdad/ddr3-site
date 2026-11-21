// Avaliações do Google. A chamada real será feita por uma Supabase Edge Function
// (a chave da Places API nunca vai ao navegador). Até lá: status 'unconfigured'.
export async function getGoogleReviews() {
  return { status: 'unconfigured', reviews: [] };
}
