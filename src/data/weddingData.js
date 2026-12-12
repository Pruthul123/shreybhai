import heroCourtyardImg from '../assets/hero-courtyard.jpg';
import mehndiCourtyardImg from '../assets/mehndi-courtyard.jpg';
import manglikCeremonyImg from '../assets/manglik-ceremony.jpg';
import haldiCelebrationImg from '../assets/haldi-celebration.jpg';
import weddingMandirImg from '../assets/wedding-mandir.jpg';
import floralVignetteImg from '../assets/floral-vignette.jpg';
import venueResortImg from '../assets/venue-resort.jpg';

export const weddingArtwork = {
  heroCourtyard: heroCourtyardImg,
  mehndiCourtyard: mehndiCourtyardImg,
  manglikCeremony: manglikCeremonyImg,
  haldiCelebration: haldiCelebrationImg,
  weddingMandir: weddingMandirImg,
  floralVignette: floralVignetteImg,
  venueResort: venueResortImg,
};

export const weddingData = {
  couple: {
    groom: 'Dr. Shrey',
    bride: 'Yashvi',
    groomOrigin: 'Australia',
    brideOrigin: 'Canada',
    groomGrandparents: 'Vihabhai & Santaben Patel',
    brideGrandparents: 'Amthabhai & Kantaben Patel',
  },
  weddingDate: {
    display: 'Sunday, 3 January 2027',
    shortDisplay: '3 January 2027',
    isoTargetIST: '2027-01-03T00:00:00+05:30',
  },
  opening: {
    overline: 'A WEDDING CELEBRATION',
    tagline: 'A celebration of love, family and togetherness.',
    ctaLabel: 'OPEN INVITATION',
  },
  hero: {
    label: 'THE WEDDING',
    invitedByLabel: 'Invited by',
    hostsSummary: 'Anil & Asha Patel',
  },
  blessing: {
    invocation: 'Shree Swaminarayano Vijayate',
    graceLine: 'With the grace and blessings of',
    gurus:
      'Bhagwan Swaminarayan, Guruhari Pramukh Swami Maharaj and Pragat Guruhari Mahant Swami Maharaj',
    hosts: 'Anil & Asha Patel',
    invitationLine: 'invite you to celebrate the wedding of their beloved son.',
    homeAddress: '25, Washington Street, Parafield Gardens, Adelaide, SA 5107',
  },
  hosts: [
    {
      name: 'Anil Patel',
      phoneDisplay: '+61 433 916 405',
      phoneHref: 'tel:+61433916405',
      whatsappHref: 'https://wa.me/61433916405',
    },
    {
      name: 'Asha Patel',
      phoneDisplay: '+61 430 227 211',
      phoneHref: 'tel:+61430227211',
      whatsappHref: 'https://wa.me/61430227211',
    },
  ],
  events: [
    {
      id: 'mehndi',
      number: '01',
      theme: 'mehndi',
      image: mehndiCourtyardImg,
      imageAlt:
        'Botanical sage-mint and ivory Indian courtyard adorned with jasmine, pink roses, lotus pond, brass henna bowls, and a peacock',
      imagePosition: 'center 60%',
      title: 'Mehndi',
      date: 'Thursday, 31 December 2026',
      inviteLead: 'Anil & Asha Patel',
      inviteText: 'cordially invite you to celebrate the Mehndi of',
      honoree: 'Dr. Shrey & Yashvi',
      shortTime: '3:00 PM onwards',
      summaryTime: '3:00 PM onwards · Followed by dinner',
      timings: [
        {
          label: 'Mehndi Celebration',
          time: '3:00 PM onwards',
          note: 'Followed by dinner',
        },
      ],
      venue: {
        name: 'Holiday Home Club Resort',
        shortLocation: 'Aluva, Gandhinagar, Gujarat',
        addressLines: [
          'Aluva Village,',
          'Near Gram Bharti Cross Road,',
          'Pethapur–Mahudi Road, Aluva,',
          'Gandhinagar, Gujarat 382650',
        ],
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Holiday+Home+Club+Resort,+Aluva+Village,+Near+Gram+Bharti+Cross+Road,+Pethapur+Mahudi+Road,+Aluva,+Gandhinagar,+Gujarat+382650',
      },
      showHosts: true,
      giftNote: 'No boxed gifts, please.',
    },
    {
      id: 'manglik',
      number: '02',
      theme: 'manglik',
      image: manglikCeremonyImg,
      imageAlt:
        'Traditional sandstone palace courtyard with marigold garlands, mango leaves, brass kalash, glowing diyas, and bandhani silk',
      imagePosition: 'center 58%',
      invocation: 'Shree Swaminarayano Vijayate',
      title: 'Manglik Shubh Prasang',
      date: 'Friday, 1 January 2027',
      inviteLead: 'Anil & Asha Patel',
      inviteText:
        'request the honour of your presence at the Manglik Prasang of their beloved son.',
      honoree: 'Dr. Shrey',
      shortTime: '8:00 AM to 2:00 PM · Evening 6:00 PM onwards',
      summaryTime: '8:00 AM – 2:00 PM · Dinner 6:00 PM · Fun Fiesta 8:00 PM',
      ceremonies: [
        'Ganesh Sthapana & Mandap Muhurat',
        'Gruh Shanti & Mameru',
      ],
      timings: [
        {
          label: 'Morning Ceremonies',
          time: '8:00 AM to 2:00 PM',
        },
      ],
      eveningCelebrations: [
        {
          label: 'Dinner',
          time: '6:00 PM onwards',
        },
        {
          label: 'Fun Fiesta',
          time: '8:00 PM onwards',
          note: 'An evening of joy & entertainment',
        },
      ],
      blessingsHeading: 'WITH BLESSINGS FROM',
      blessingsFrom: [
        'Late Amrutbhai & Kailashben Patel',
        'Late Bharatbhai & Maniben Patel',
        'Hasmukh & Daksha Patel',
        'Dipak & Sonal Patel',
        'Jigar & Bijal Patel',
        'Hitesh & Kamina Patel',
        'Jignesh & Anjana Patel',
        'Devraj & Dimple Patel',
      ],
      siblingsHeading: "Hosted with love by Shrey's brothers & sisters",
      siblingsList:
        'Vidhee & Saurabh · Devam · Dhyani · Diya · Hirva · Kirtan · Mayank · Krishiv · Tatvam',
      venue: {
        name: 'Holiday Home Club Resort',
        shortLocation: 'Aluva, Gandhinagar, Gujarat',
        addressLines: [
          'Aluva Village, Near Gram Bharti Cross Road,',
          'Pethapur–Mahudi Road, Aluva,',
          'Gandhinagar, Gujarat 382650',
        ],
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Holiday+Home+Club+Resort,+Aluva+Village,+Near+Gram+Bharti+Cross+Road,+Pethapur+Mahudi+Road,+Aluva,+Gandhinagar,+Gujarat+382650',
      },
      showHosts: false,
      giftNote: 'No boxed gifts, please.',
    },
    {
      id: 'haldi',
      number: '03',
      theme: 'haldi',
      image: haldiCelebrationImg,
      imageAlt:
        'Golden hour Indian courtyard with marigold pillars, glowing lanterns, brass bowl of turmeric and rose petals, dholak, and dandiya sticks',
      imagePosition: 'center 58%',
      invocation: 'Shree Swaminarayano Vijayate',
      title: 'Haldi Ceremony',
      date: 'Saturday, 2 January 2027',
      inviteLead: 'Anil & Asha Patel',
      inviteText: 'cordially invite you to celebrate the Haldi of',
      honoree: 'Dr. Shrey & Yashvi',
      shortTime: 'Lunch 11:00 AM · Haldi 2:00 PM · Sangeet 8:00 PM',
      summaryTime: 'Lunch 11:00 AM · Haldi 2:00 PM · Dinner 6:30 PM · Sangeet 8:00 PM',
      scheduleHeading: 'Event Schedule',
      timings: [
        { label: 'Lunch', time: '11:00 AM' },
        { label: 'Haldi', time: '2:00 PM onwards' },
        { label: 'Dinner', time: '6:30 PM onwards' },
        { label: 'Sangeet Sandhya', time: '8:00 PM onwards' },
      ],
      venueLabel: 'Venue for all 2 January events',
      venue: {
        name: 'Lords SKD Resort',
        shortLocation: 'Barwala, Botad, Gujarat',
        addressLines: [
          'Survey No. 1517,',
          'Barwala–Sarangpur Highway,',
          'Barwala, Botad,',
          'Gujarat 382450, India',
        ],
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Lords+SKD+Resort,+Survey+No.+1517,+Barwala+Sarangpur+Highway,+Barwala,+Botad,+Gujarat+382450,+India',
      },
      description:
        'Join us for a vibrant evening filled with music, dance, fun and unforgettable memories.',
      showHosts: true,
    },
    {
      id: 'wedding',
      number: '04',
      theme: 'wedding',
      image: weddingMandirImg,
      imageAlt:
        'Illuminated Swaminarayan stone mandir beneath a deep royal navy night sky with hanging brass lanterns, floral wedding mandap, havan fire, and peacocks',
      imagePosition: 'center 52%',
      invocation: 'Shree Swaminarayano Vijayate',
      graceIntro: 'With the grace and blessings of',
      gurus:
        'Bhagwan Swaminarayan, Guruhari Pramukh Swami Maharaj and Pragat Guruhari Mahant Swami Maharaj.',
      title: 'The Wedding',
      date: 'Sunday, 3 January 2027',
      inviteLead: 'Anil & Asha Patel',
      inviteText: 'invite you to celebrate the wedding of their beloved son.',
      honoree: 'Dr. Shrey & Yashvi',
      shortTime: 'Jaan Prasthan 1:30 PM · Hast Melap 6:00 PM',
      summaryTime: 'Jaan Prasthan 1:30 PM · Hast Melap 6:00 PM · Followed by dinner',
      coupleDetail: {
        groom: 'Dr. Shrey',
        groomOrigin: 'Australia',
        groomLineageLabel: 'Grandson of',
        groomLineage: 'Vihabhai & Santaben Patel',
        bride: 'Yashvi',
        brideOrigin: 'Canada',
        brideLineageLabel: 'Granddaughter of',
        brideLineage: 'Amthabhai & Kantaben Patel',
      },
      scheduleHeading: 'Wedding Schedule',
      timings: [
        { label: 'Jaan Prasthan', time: '1:30 PM' },
        { label: 'Hast Melap', time: '6:00 PM', note: 'Followed by dinner' },
      ],
      venue: {
        name: 'BAPS Swaminarayan Mandir',
        shortLocation: 'Sarangpur, Gujarat 382450',
        addressLines: ['Sarangpur, Gujarat 382450'],
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=BAPS+Swaminarayan+Mandir,+Sarangpur,+Gujarat+382450',
      },
      showHosts: true,
      closingNote:
        'Your gracious presence and blessings will make this celebration truly memorable.',
      giftNote: 'No boxed gifts, please.',
    },
  ],
  venues: [
    {
      id: 'holiday-home',
      name: 'Holiday Home Club Resort',
      eventsLabel: 'Mehndi & Manglik Shubh Prasang',
      datesLabel: '31 December 2026 – 1 January 2027',
      address:
        'Aluva Village, Near Gram Bharti Cross Road, Pethapur–Mahudi Road, Aluva, Gandhinagar, Gujarat 382650',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Holiday+Home+Club+Resort,+Aluva+Village,+Near+Gram+Bharti+Cross+Road,+Pethapur+Mahudi+Road,+Aluva,+Gandhinagar,+Gujarat+382650',
      image: venueResortImg,
      imageAlt: 'Heritage Indian resort garden pavilion with carved sandstone colonnades and lotus reflection pool',
      accent: 'botanical',
    },
    {
      id: 'lords-skd',
      name: 'Lords SKD Resort',
      eventsLabel: 'Haldi, Lunch, Dinner & Sangeet Sandhya',
      datesLabel: '2 January 2027',
      address:
        'Survey No. 1517, Barwala–Sarangpur Highway, Barwala, Botad, Gujarat 382450, India',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Lords+SKD+Resort,+Survey+No.+1517,+Barwala+Sarangpur+Highway,+Barwala,+Botad,+Gujarat+382450,+India',
      image: haldiCelebrationImg,
      imageAlt: 'Festive Indian courtyard decorated with marigold garlands and glowing brass lanterns',
      accent: 'saffron',
    },
    {
      id: 'baps-sarangpur',
      name: 'BAPS Swaminarayan Mandir, Sarangpur',
      eventsLabel: 'The Wedding — Jaan Prasthan & Hast Melap',
      datesLabel: '3 January 2027',
      address: 'Sarangpur, Gujarat 382450',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=BAPS+Swaminarayan+Mandir,+Sarangpur,+Gujarat+382450',
      image: weddingMandirImg,
      imageAlt: 'Illuminated BAPS Swaminarayan Mandir and floral mandap beneath a royal navy night sky',
      accent: 'royal',
    },
  ],
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'invitation', label: 'Invitation' },
    { id: 'celebrations', label: 'Celebrations' },
    { id: 'venues', label: 'Venues' },
    { id: 'contact', label: 'Contact' },
  ],
};
