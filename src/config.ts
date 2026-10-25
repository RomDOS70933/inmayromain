// Données communes aux 3 langues. Les textes traduits sont dans src/i18n/*.json
export const site = {
  names: ['Inma', 'Romain'],
  // Date et heure de la cérémonie (heure locale Espagne, été = +02:00)
  date: '2027-06-12T17:00:00+02:00',
  dateLabel: { fr: '22 mai 2027', es: '22 de mayo de 2027', en: '22 May 2027' },
  venue: {
    name: 'Finca El Bosco',
    city: 'Murcia, Espagne',
    address: 'Camino de Don Luis, n.12.A 30110 Cabezo de Torres, Murcia',
    mapsUrl: 'https://maps.app.goo.gl/i9LaEFeTwqeEhdLL9',
    // Optionnel : URL "Partager > Intégrer" d'OpenStreetMap ou Google Maps. Laisser vide pour ne pas afficher la carte.
    mapEmbed: '',
  },
  // Lien vers le formulaire (Tally / Google Forms), un par langue. Laisser vide tant qu'il n'existe pas.
  rsvp: { fr: '', es: '', en: '' },
  // Cagnotte / paiement (PayPal, Wise, Revolut...)
  giftUrl: '',
  // Ligne de temps : l'heure est commune, le libellé vient de i18n (program.items.<key>)
  timeline: [
    { time: '12:00', icon: '💐', key: 'welcome' },
    { time: '12:30', icon: '💍', key: 'ceremony' },
    { time: '14:00', icon: '🥂', key: 'cocktail' },
    { time: '15:30', icon: '🍽️', key: 'lunch' },
    { time: '20:00', icon: '💃', key: 'party' },
  ],
  photos: ['first-photo.webp', 'young-in-paris.webp', 'selfie-in-nice.webp', 'chinese-great-wall.webp', 'scooter-china.webp'], // dans public/photos/
  lodging: [
    { name: 'Hôtel / Hotel 1', distance: '5 min', price: '€€', url: '#' },
    { name: 'Casa rural 2', distance: '10 min', price: '€€', url: '#' },
    { name: 'Airbnb 3', distance: '15 min', price: '€', url: '#' },
  ],
  contacts: [
    { name: 'Témoin 1', langs: 'FR · EN', whatsapp: '+34600000000' },
    { name: 'Testigo 2', langs: 'ES · EN', whatsapp: '+34600000001' },
  ],
  // Guide de survie linguistique : 8 à 10 lignes maximum
  phrases: [
    { fr: 'Santé !', es: '¡Salud!', en: 'Cheers!' },
    { fr: 'Vive les mariés !', es: '¡Vivan los novios!', en: 'Long live the newlyweds!' },
    { fr: 'Félicitations', es: '¡Enhorabuena!', en: 'Congratulations' },
    { fr: "C'est délicieux", es: '¡Qué rico!', en: "It's delicious" },
    { fr: "D'accord", es: 'Vale', en: 'OK' },
    { fr: 'Bon appétit', es: 'Buen provecho', en: 'Enjoy your meal' },
    { fr: 'Où sont les toilettes ?', es: '¿Dónde está el baño?', en: 'Where is the toilet?' },
    { fr: 'On y va !', es: '¡Vamos!', en: "Let's go!" },
  ],
};
