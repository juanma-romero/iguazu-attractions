const SchemaMarkup = ({ attraction }) => {
  // Convert days array to schema format
  const getOpeningHours = (horarios) => {
    if (!horarios || horarios.length === 0) return [];

    const dayMap = {
      0: 'Sunday',
      1: 'Monday',
      2: 'Tuesday',
      3: 'Wednesday',
      4: 'Thursday',
      5: 'Friday',
      6: 'Saturday'
    };

    return horarios.map(horario => {
      const daysOfWeek = horario.dias.map(day => dayMap[day]);
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: daysOfWeek,
        opens: horario.apertura,
        closes: horario.cierre,
        description: horario.nota || undefined
      };
    });
  };

  // Convert prices to schema format
  const getOffers = (precios) => {
    if (!precios || precios.length === 0) return [];

    return precios.map(precio => ({
      '@type': 'Offer',
      name: precio.tipo_ticket,
      price: precio.valor?.toString(),
      priceCurrency: precio.moneda,
      description: precio.nota || undefined
    }));
  };

  // Create the main schema object
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: attraction.nombre_atraccion,
    description: attraction.descripcion_corta,
    address: {
      '@type': 'PostalAddress',
      addressLocality: attraction.ubicacion,
      addressCountry: attraction.ubicacion.includes('Argentina') ? 'AR' : 'BR'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: attraction.latitud,
      longitude: attraction.longitud
    },
    openingHoursSpecification: getOpeningHours(attraction.horarios),
    offers: getOffers(attraction.precios),
    touristType: 'Nature tourism',
    url: attraction.web_oficial_tickets || undefined,
    telephone: attraction.contacto?.telefono || undefined,
    email: attraction.contacto?.email || undefined
  };

  // Add additional properties if available
  if (attraction.contacto?.whatsapp) {
    schemaData.contactPoint = {
      '@type': 'ContactPoint',
      telephone: attraction.contacto.whatsapp,
      contactType: 'WhatsApp',
      availableLanguage: ['Spanish', 'Portuguese']
    };
  }

  if (attraction.tips) {
    schemaData.additionalProperty = {
      '@type': 'PropertyValue',
      name: 'Visitor Tips',
      value: attraction.tips
    };
  }

  if (attraction.como_llegar) {
    schemaData.gettingThere = attraction.como_llegar;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaData, null, 2)
      }}
    />
  );
};

export default SchemaMarkup;
