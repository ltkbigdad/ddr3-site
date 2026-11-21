// Lista de serviços em dados estruturados (sem preços e sem endereço).
export const serviceListJsonLd = (listName, categories) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: listName,
  itemListElement: categories.flatMap((c) => c.services).map((sv, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'Service', name: sv.name, description: sv.description, provider: { '@type': 'Organization', name: 'DDR3 Soluctions' } },
  })),
});
