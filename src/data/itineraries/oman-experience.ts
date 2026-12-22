import type { PackageDetails } from '../package-types';

export const omanExperienceDetails: PackageDetails = {
  overview:
    'Experience the timeless beauty of the Sultanate of Oman with private 4x4 transfers, handpicked 4-star & 5-star accommodations, and licensed local Omani guides. From historic forts and bustling souqs to serene mountain canyons and turquoise coastlines, every detail is arranged for a seamless holiday.',
  validity: '01 May 2026 – 30 Apr 2027',
  itinerary: [
    {
      title: 'Arrive Muscat',
      description:
        'You will arrive at the Muscat International Airport. Upon your arrival you proceed straight to Immigration (quick & simple). At the General arrival lounge you will be met by our friendly & efficient Oman chauffeur who will assist you to the comforts of our vehicle to drive you to the hotel. Overnight in Muscat.',
      transfer: {
        label: 'Private arrival transfer',
        title: 'Muscat International Airport to Golden Tulip Hotel Muscat',
        from: 'Muscat International Airport',
        to: 'Golden Tulip Hotel Muscat (2N)',
      },
    },
    {
      title: 'In Muscat (City Tour & Mutrah Souq)',
      description:
        'After breakfast, meet your tour guide for a Muscat city tour starting with Bait Al Zubair Museum (flora, fauna & giant fossil). Proceed to the Sultan Qaboos Grand Mosque (open Sat–Thu, 8:00–11:00 AM, except holidays), featuring its 4,260 sq.m one-piece prayer hall carpet and chandelier. Continue to Al Alam Palace (photo stop) flanked by Jalali & Mirani forts, then drive along the Corniche to Mutrah Souq, famous for frankincense and sandalwood. Overnight stay in Muscat.',
      photos: [
        { src: '/images/packages/muscat-mosque.jpg', alt: 'Sultan Qaboos Grand Mosque, Muscat' },
        { src: '/images/brand/alanwar-muscat.jpg', alt: 'Muscat Corniche and Mutrah' },
      ],
    },
    {
      title: 'Muscat / Nizwa / Bahla / Jabreen / Nizwa',
      description:
        "After breakfast, check out and proceed to Nizwa. Visit the 17th-century Nizwa Fort with its enormous round tower and Nizwa Souq (famous for hand-carved Khanjars, silver jewellery, and the Friday goat & cattle auction). En route to Jabreen Castle, stop at Bahla Fort (UNESCO World Heritage Site) for photos. Explore Jabreen Castle's painted ceilings and Majlis, plus the ruins of Tanuf and its active Falaj irrigation system. Overnight stay in Nizwa.",
      photos: [
        { src: '/images/packages/highlights-oman.jpg', alt: 'Nizwa Fort, Oman' },
      ],
    },
    {
      title: 'Nizwa / Al Hamra / Jabal Shams / Nizwa',
      description:
        "After breakfast, tour Misfah, a centuries-old mountain village hewn out of rock with traditional Falaj water pools. Continue via Al Hamra to Jabal Shams (\"Mountain of the Sun\", Oman's highest peak at 3,009m), also known as the Grand Canyon of Oman. Take a walk along the Grand Canyon rim before returning to your hotel. Overnight stay in Nizwa.",
    },
    {
      title: 'Nizwa / Sinaw / Ibra / Wahiba Sands',
      description:
        'After breakfast, check out and proceed to Ibra to see the old mud houses, stopping at Sinaw. Drive into the Wahiba Sands ("Sea of Sand") for thrilling 4x4 dune driving, meet a Bedouin family to learn about desert life, and enjoy dinner under the star-studded sky. Dinner and overnight stay in the Desert (Al Salam Camp).',
      photos: [
        { src: '/images/dest/desert.jpg', alt: 'Wahiba Sands Desert, Oman' },
      ],
    },
    {
      title: 'Wahiba / Wadi Bani Khalid / Ras Al Hadd',
      description:
        'After breakfast at camp, check out and drive through the mountains to Wadi Bani Khalid, featuring date palms and crystal-clear blue pools where you can enjoy a swim (comfortable clothes & walking shoes recommended). Check in at Best Western Sur. At 21:00 hrs, proceed to Ras Al Jinz to see green-back turtles coming ashore to lay eggs (sighting not guaranteed). Overnight in Sur.',
    },
    {
      title: 'Ras Al Hadd / Sur / Wadi Shab / Quriyat / Muscat / Out',
      description:
        'After breakfast, proceed to Sur (famous for dhow building) and drive along the coast to Wadi Shab ("Ravine between Cliffs") for a scenic walk, followed by a swim at the white beach. Continue along the Gulf of Oman coastline past the 1635 watchtower at Quriyat, then transfer to Muscat International Airport for your onward flight (or your Muscat hotel if extending). End of Tour.',
    },
  ],
  seasons: [
    {
      name: 'Season 1',
      period: '01 Sep 2026 – 30 Apr 2027',
      rates: [
        { group: '2 PAX', total: 'OMR 696.345', perPerson: 'OMR 348.173' },
        { group: '4 PAX', total: 'OMR 461.031', perPerson: 'OMR 115.258' },
        { group: '6 PAX', total: 'OMR 606.756', perPerson: 'OMR 101.126' },
        { group: '8 PAX', total: 'OMR 438.730', perPerson: 'OMR 54.841' },
      ],
    },
    {
      name: 'Season 2',
      period: '01 May 2026 – 31 Aug 2026',
      rates: [
        { group: '2 PAX', total: 'OMR 640.592', perPerson: 'OMR 320.296' },
        { group: '4 PAX', total: 'OMR 421.812', perPerson: 'OMR 105.453' },
        { group: '6 PAX', total: 'OMR 567.537', perPerson: 'OMR 94.590' },
        { group: '8 PAX', total: 'OMR 403.740', perPerson: 'OMR 50.468' },
      ],
    },
  ],
  ratesNote:
    "Supplement for local lunch: USD 16.00 per day. Prices valid 01 May 2026 – 30 Apr 2027 (excluding Christmas Eve, New Year's Eve, Easter, peak season & local holidays).",
  includes: [
    'Private arrival transfer',
    '2 nights stay at Golden Tulip Hotel Muscat (twin sharing standard room)',
    '2 nights stay at Al Dyar Hotel Nizwa (twin sharing standard room)',
    '1 night stay at Al Salam Camp (twin sharing dune villa)',
    '1 night stay at Best Western Sur (twin standard room)',
    'Breakfast from Day 2 to Day 7 & Dinner on Day 5',
    'Half-day Muscat city tour with English-speaking guide cum driver',
    '5 days round trip with English-speaking guide & mineral water',
  ],
  excludes: [
    'All entrance fees to places of interest visited as per the itinerary',
    'Cost of Oman entry visa & items of personal nature',
    'Any meals other than specified above & tips/porterage',
    'Christmas Eve & New Year Gala dinner and rooms supplement',
  ],
  notes: [
    { icon: 'calendar-check', text: 'Tour is on a request basis and can start any day of the week. If accommodation is unavailable, we offer operating the tour in reverse.' },
    { icon: 'landmark', text: 'All museum and fort visits are subject to change without notice (museums are normally closed Fridays, Saturdays, and public holidays; forts may close for renovations).' },
    { icon: 'mosque', text: 'Sultan Qaboos Grand Mosque is open to visitors Saturday–Thursday, 08:00–11:00 hrs (closed Fridays and public holidays).' },
    { icon: 'circle-info', text: "Prices are valid from 01 May 2026 to 30 April 2027 (excluding Christmas Eve, peak season, New Year's Eve, Easter, and local holidays)." },
  ],
};
