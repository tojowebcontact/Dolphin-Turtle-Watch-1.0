export type Language = 'FR' | 'EN';

export interface ExcursionStep {
  id: number;
  title: string;
  duration?: string;
  meta?: string;
  description: string;
  image: string;
}

export const translations = {
  FR: {
    nav: {
      home: "Accueil",
      about: "L'excursion",
      gallery: "Galerie",
      contact: "Contact & Réservation",
    },
    hero: {
      badge: "Excursion Privée de Prestige",
      title: "Dolphin & Turtle Watch",
      subtitle: "Une aventure privée inoubliable de 3h à Pointe aux Canonniers, Maurice.",
      desc: "Départ matinal sur mesure, observation des dauphins (90% de chances), plongée snorkeling dans des fonds marins d'exception, rencontre intime avec les tortues (80% de chances) et escale détente sur une plage paradisiaque avec boissons à volonté.",
      cta: "Réserver mon bateau",
      learnMore: "Découvrir l'excursion",
    },
    quickInfo: {
      location: {
        title: "Lieu d'activité",
        value: "Pointe aux Canonniers, Maurice",
        desc: "Départ direct sur la plage",
      },
      schedule: {
        title: "Horaires flexibles",
        value: "6h00 à 11h00",
        desc: "Départ ajustable sur demande",
      },
      price: {
        title: "Tarif Unique",
        value: "300 €",
        desc: "Location du bateau privé (ce n'est pas un prix par personne) • Max 4 pers.",
      },
      duration: {
        title: "Durée Totale",
        value: "Environ 3 heures",
        desc: "Une matinée d'émerveillement",
      },
    },
    presentation: {
      title: "Le Déroulement de Votre Aventure",
      subtitle: "Votre sécurité, votre confort et des souvenirs magiques sont nos priorités absolues.",
      steps: [
        {
          id: 1,
          title: "Rencontre avec les Dauphins",
          duration: "25-30 min",
          meta: "🐬 90% de chances d'observation",
          description: "Nous prenons la mer dès le matin pour aller observer et admirer les dauphins dans leur milieu naturel. Un moment inoubliable au lever du soleil.",
          image: "" // Filled dynamically in component
        },
        {
          id: 2,
          title: "Snorkeling dans le Lagon",
          duration: "45 min",
          meta: "🐠 Profondeur idéale de 1,5m",
          description: "Plongez dans des eaux translucides et peu profondes pour explorer des jardins de coraux préservés, abritant une faune marine colorée spectaculaire.",
          image: ""
        },
        {
          id: 3,
          title: "Le Spot des Tortues",
          duration: "45 min",
          meta: "🐢 80% de chances de rencontre",
          description: "Nous nous rapprochons d'un spot préservé où résident de majestueuses tortues de mer. Nagez en toute quiétude à leurs côtés dans le respect de l'animal.",
          image: ""
        },
        {
          id: 4,
          title: "Escale sur une Plage Paradisiaque",
          duration: "1h environ",
          meta: "🍹 Boissons alcoolisées & softs inclus",
          description: "Terminez en beauté avec un arrêt sur une plage de carte postale. Sable blanc, eaux turquoises et dégustation de boissons fraîches (softs et boissons alcoolisées).",
          image: ""
        }
      ] as ExcursionStep[],
      inclusionsTitle: "Ce qui est inclus dans votre réservation",
      inclusions: [
        "Privatisation totale du bateau rapide avec skipper professionnel",
        "Équipement de snorkeling complet de qualité (masques et tubas)",
        "Boissons rafraîchissantes incluses (softs et boissons alcoolisées)",
        "Garantie d'un itinéraire flexible adapté à votre rythme"
      ],
      safetyTitle: "Respect de la faune sauvage",
      safetyText: "Chez Dolphin & Turtle Watch, nous pratiquons une observation responsable. Nous ne poursuivons pas les animaux et veillons à maintenir une distance respectueuse pour préserver leur tranquillité tout en vous offrant les plus beaux points de vue."
    },
    gallery: {
      title: "Notre Galerie",
      subtitle: "Voici de véritables aperçus des paysages et de la faune extraordinaire que vous rencontrerez lors de votre sortie.",
      captions: {
        dolphins: "Dauphins joueurs au petit matin près de la Pointe aux Canonniers",
        snorkeling: "Fonds marins préservés et bancs de poissons tropicaux",
        turtles: "Rencontre inoubliable avec une tortue marine curieuse",
        beach: "Escale détente avec nos boissons fraîches offertes"
      }
    },
    contact: {
      title: "Réservez Votre Bateau Privé",
      subtitle: "Planifiez votre excursion privée de rêve. Remplissez ce formulaire pour générer votre message de réservation, ou écrivez-nous directement par WhatsApp au +230 5505 9321.",
      form: {
        name: "Votre Nom Complet",
        email: "Votre Adresse E-mail",
        date: "Date Souhaitée",
        time: "Heure de Départ Souhaitée",
        timePlaceholder: "Ex: 7h30 (entre 6h et 11h)",
        guests: "Nombre de Participants",
        guestsOption: "personnes (maximum 4)",
        message: "Demandes Particulières ou Boissons Préférées",
        messagePlaceholder: "Indiquez-nous si vous souhaitez ajuster l'horaire, ou si vous préférez certaines boissons...",
        submit: "Préparer ma Demande WhatsApp",
        success: "Félicitations ! Les détails de votre demande sont prêts. Veuillez cliquer sur le bouton ci-dessous pour l'envoyer directement via WhatsApp à notre capitaine au +230 5505 9321 afin de valider votre réservation."
      },
      direct: {
        title: "Réservation Ultra-Rapide",
        desc: "Vous souhaitez bloquer votre bateau immédiatement ou poser une question rapide ? Échangez directement avec notre capitaine par WhatsApp.",
        cta: "Discuter sur WhatsApp",
        locationTitle: "Où nous trouver ?",
        locationDesc: "Rendez-vous directement sur la plage de la Pointe aux Canonniers à Maurice. Notre skipper vous y accueillera avec le sourire devant le bateau."
      }
    },
    footer: {
      rights: "Tous droits réservés. Dolphin & Turtle Watch - Pointe aux Canonniers, Île Maurice.",
      eco: "🌿 Activité engagée dans la protection et le respect de la faune marine."
    },
    reviews: {
      title: "Ce que disent nos voyageurs",
      subtitle: "Découvrez les retours authentiques de nos clients sur leur expérience privée.",
      items: [
        {
          rating: 5,
          text: "superbe expérience ! j’ai pu nagé avec les dauphins et les tortues 🌺",
          author: "Jovana P."
        },
        {
          rating: 5,
          text: "Nous avons fait une très belle excursion avec ma fille pour aller voir les dauphins. Malgré le fait qu’ils soient vite parti, Ronaldo nous y a emmené le matin suivant afin que nous puissions les voir davantage et c’était vraiment superbe à voir ! Merci encore à vous deux de nous avoir permis de voir cela !",
          author: "Anabela C."
        },
        {
          rating: 5,
          text: "Superbe expérience… un petit bateau qui permet de respecter ces animaux si fragile.. Radj, notre guide a su nous faire vivre un moment inoubliable…",
          author: "Paul B."
        }
      ]
    }
  },
  EN: {
    nav: {
      home: "Home",
      about: "The Excursion",
      gallery: "Gallery",
      contact: "Contact & Booking",
    },
    hero: {
      badge: "Premium Private Excursion",
      title: "Dolphin & Turtle Watch",
      subtitle: "An unforgettable 3-hour private boat adventure in Pointe aux Canonniers, Mauritius.",
      desc: "Tailored early morning departure, wild dolphin watching (90% sighting rate), snorkeling in spectacular coral reefs, intimate turtle encounters (80% sighting rate), and a relaxing stop at a paradise beach with unlimited drinks.",
      cta: "Book My Boat",
      learnMore: "Discover the Journey",
    },
    quickInfo: {
      location: {
        title: "Departure Location",
        value: "Pointe aux Canonniers, Mauritius",
        desc: "Direct boarding from the sand",
      },
      schedule: {
        title: "Flexible Hours",
        value: "6:00 AM to 11:00 AM",
        desc: "Adjustable departure upon request",
      },
      price: {
        title: "Flat Rate",
        value: "300 €",
        desc: "Private boat rental price (this is not a price per person) • Max 4 guests",
      },
      duration: {
        title: "Total Duration",
        value: "Around 3 hours",
        desc: "A morning filled with wonder",
      },
    },
    presentation: {
      title: "Your Morning Itinerary",
      subtitle: "Your safety, comfort, and everlasting memories are our absolute priorities.",
      steps: [
        {
          id: 1,
          title: "Meet the Dolphins",
          duration: "25-30 mins",
          meta: "🐬 90% sighting chance",
          description: "We set sail early in the morning to observe and admire wild dolphins playing in their natural habitat. A breathtaking moment at sunrise.",
          image: ""
        },
        {
          id: 2,
          title: "Coral Reef Snorkeling",
          duration: "45 mins",
          meta: "🐠 Perfect depth of 1.5m",
          description: "Plunge into translucent, shallow lagoon waters to explore protected coral gardens teeming with spectacular, colorful tropical fish.",
          image: ""
        },
        {
          id: 3,
          title: "The Sea Turtle Spot",
          duration: "45 mins",
          meta: "🐢 80% encounter chance",
          description: "We anchor at a beautiful preserved spot where majestic sea turtles reside. Swim peacefully alongside them in a calm, respectful atmosphere.",
          image: ""
        },
        {
          id: 4,
          title: "Paradise Beach Stop",
          duration: "Approx. 1 hour",
          meta: "🍹 Alcoholic & soft drinks included",
          description: "End this amazing trip with a stop on a picture-perfect white sand beach. Unwind, swim, and enjoy cold refreshments (soft drinks and alcoholic beverages).",
          image: ""
        }
      ] as ExcursionStep[],
      inclusionsTitle: "What is included in your booking",
      inclusions: [
        "Full private speedboat rental with a professional local skipper",
        "High-quality snorkeling gear (masks and snorkels)",
        "Complimentary unlimited refreshments (soft drinks and alcoholic beverages)",
        "Guaranteed flexible itinerary matching your preferred group pace"
      ],
      safetyTitle: "Wildlife Conservation First",
      safetyText: "At Dolphin & Turtle Watch, we practice responsible animal viewing. We never chase or stress marine wildlife, keeping a respectful distance to preserve their peace while offering you the most wonderful views."
    },
    gallery: {
      title: "Our Gallery",
      subtitle: "Real photographs of the breathtaking landscapes and marine wildlife you will meet during your trip.",
      captions: {
        dolphins: "Playful dolphins in the morning sun near Pointe aux Canonniers",
        snorkeling: "Pristine coral gardens and schools of tropical fish",
        turtles: "An unforgettable swim with a curious local sea turtle",
        beach: "Relaxing beach break with our complimentary cold beverages"
      }
    },
    contact: {
      title: "Book Your Private Boat",
      subtitle: "Plan your dream private island escape. Fill out this form to generate your booking message, or message us directly on WhatsApp at +230 5505 9321.",
      form: {
        name: "Your Full Name",
        email: "Your Email Address",
        date: "Desired Date",
        time: "Preferred Departure Time",
        timePlaceholder: "e.g. 7:30 AM (between 6 AM and 11 AM)",
        guests: "Number of Guests",
        guestsOption: "guests (maximum 4)",
        message: "Special Requests or Drink Preferences",
        messagePlaceholder: "Let us know if you want to adjust the departure time, require specific drinks...",
        submit: "Prepare My WhatsApp Request",
        success: "Congratulations! Your request details are ready. Please click the button below to send them directly via WhatsApp to our captain at +230 5505 9321 to secure your booking."
      },
      direct: {
        title: "Instant Fast Booking",
        desc: "Want to lock in your boat instantly or ask a quick question? Message our captain directly via WhatsApp for quick verification.",
        cta: "Chat on WhatsApp",
        locationTitle: "Where to find us?",
        locationDesc: "Meet us right on the beach at Pointe aux Canonniers, Mauritius. Our friendly skipper will greet you on the sand next to our private boat."
      }
    },
    footer: {
      rights: "All rights reserved. Dolphin & Turtle Watch - Pointe aux Canonniers, Mauritius.",
      eco: "🌿 Committed to sustainable tourism and marine wildlife conservation."
    },
    reviews: {
      title: "What Our Travelers Say",
      subtitle: "Discover authentic feedback from our guests about their private experience.",
      items: [
        {
          rating: 5,
          text: "Superb experience! I was able to swim with dolphins and turtles 🌺",
          author: "Jovana P."
        },
        {
          rating: 5,
          text: "We had a very beautiful excursion with my daughter to see the dolphins. Despite the fact that they swam away quickly, Ronaldo took us out again the following morning so that we could see them more, and it was truly wonderful to watch! Thank you both again for letting us experience this!",
          author: "Anabela C."
        },
        {
          rating: 5,
          text: "Superb experience... a small boat that allows us to respect these fragile animals. Radj, our guide, knew how to give us an unforgettable moment...",
          author: "Paul B."
        }
      ]
    }
  }
};
