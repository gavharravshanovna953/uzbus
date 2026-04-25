// Til sozlamalari
const translations = {
    uz: {
        heroTitle: "O'zbekiston bo'ylab <span class='text-primary'>tez va ishonchli</span> sayohat",
        heroSubtitle: "Zamonaviy avtobuslar, qulay narxlar va 24/7 mijozlarga xizmat ko'rsatish",
        searchTitle: "Bilet qidirish",
        from: "Qayerdan",
        to: "Qayerga",
        date: "Ketish sanasi",
        passengers: "Yo'lovchilar",
        searchButton: "Biletlarni ko'rsatish",
        featuresTitle: "Nega bizni tanlashadi?",
        featuresSubtitle: "Biz sizga eng yaxshi sayohat tajribasini taqdim etamiz",
        popularRoutes: "Mashhur Marshrutlar",
        popularSubtitle: "Eng ko'p bron qilinadigan yo'nalishlar",
        resultsTitle: "Topilgan marshrutlar",
        bookNow: "Bron qilish",
        price: "narx",
        duration: "davomiylik",
        hours: "soat",
        availableSeats: "bo'sh o'rindiq",
        loginRequired: "Bron qilish uchun tizimga kiring",
        loading: "Yuklanmoqda...",
        noRoutes: "Tanlangan parametrlar bo'yicha marshrut topilmadi"
    },
    ru: {
        heroTitle: "<span class='text-primary'>Быстрое и надежное</span> путешествие по Узбекистану",
        heroSubtitle: "Современные автобусы, удобные цены и круглосуточное обслуживание клиентов",
        searchTitle: "Поиск билетов",
        from: "Откуда",
        to: "Куда",
        date: "Дата отправления",
        passengers: "Пассажиры",
        searchButton: "Показать билеты",
        featuresTitle: "Почему выбирают нас?",
        featuresSubtitle: "Мы предоставляем вам лучший опыт путешествий",
        popularRoutes: "Популярные маршруты",
        popularSubtitle: "Самые бронируемые направления",
        resultsTitle: "Найденные маршруты",
        bookNow: "Забронировать",
        price: "цена",
        duration: "продолжительность",
        hours: "часов",
        availableSeats: "свободных мест",
        loginRequired: "Для бронирования войдите в систему",
        loading: "Загрузка...",
        noRoutes: "Маршруты по выбранным параметрам не найдены"
    },
    en: {
        heroTitle: "<span class='text-primary'>Fast and reliable</span> travel across Uzbekistan",
        heroSubtitle: "Modern buses, convenient prices and 24/7 customer service",
        searchTitle: "Search Tickets",
        from: "From",
        to: "To",
        date: "Departure Date",
        passengers: "Passengers",
        searchButton: "Show Tickets",
        featuresTitle: "Why Choose Us?",
        featuresSubtitle: "We provide you with the best travel experience",
        popularRoutes: "Popular Routes",
        popularSubtitle: "Most booked destinations",
        resultsTitle: "Found Routes",
        bookNow: "Book Now",
        price: "price",
        duration: "duration",
        hours: "hours",
        availableSeats: "available seats",
        loginRequired: "Please login to book tickets",
        loading: "Loading...",
        noRoutes: "No routes found for selected parameters"
    }
};

// Shaharlar ro'yxati (O'zbekiston viloyatlari)
const cities = [
    { id: 1, name: 'Toshkent', region: 'Toshkent shahri' },
    { id: 2, name: 'Samarqand', region: 'Samarqand viloyati' },
    { id: 3, name: 'Buxoro', region: 'Buxoro viloyati' },
    { id: 4, name: 'Xiva', region: 'Xorazm viloyati' },
    { id: 5, name: 'Urganch', region: 'Xorazm viloyati' },
    { id: 6, name: 'Nukus', region: 'Qoraqalpogʻiston' },
    { id: 7, name: 'Andijon', region: 'Andijon viloyati' },
    { id: 8, name: 'Fargʻona', region: 'Fargʻona viloyati' },
    { id: 9, name: 'Namangan', region: 'Namangan viloyati' },
    { id: 10, name: 'Qarshi', region: 'Qashqadaryo viloyati' },
    { id: 11, name: 'Termiz', region: 'Surxondaryo viloyati' },
    { id: 12, name: 'Guliston', region: 'Sirdaryo viloyati' },
    { id: 13, name: 'Jizzax', region: 'Jizzax viloyati' },
    { id: 14, name: 'Navoiy', region: 'Navoiy viloyati' },
    { id: 15, name: 'Chirchiq', region: 'Toshkent viloyati' }
];

// Demo marshrutlar
// Demo marshrutlar - Barcha yo'nalishlar (210 ta marshrut)
const demoRoutes = [
    // TOSHkent shahridan boshqa viloyatlarga (14 ta)
    {
        id: 1,
        departure: 'Toshkent',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 12:00',
        duration: 4,
        price: 60000,
        bus: {
            number: 'BUS001',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 2,
        departure: 'Toshkent',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 6,
        price: 85000,
        bus: {
            number: 'BUS002',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Snacks'],
            seats: 30,
            availableSeats: 15
        }
    },
    {
        id: 3,
        departure: 'Toshkent',
        arrival: 'Xiva',
        departureTime: '2024-01-20 20:00',
        arrivalTime: '2024-01-21 08:00',
        duration: 12,
        price: 120000,
        bus: {
            number: 'BUS003',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 4,
        departure: 'Toshkent',
        arrival: 'Urganch',
        departureTime: '2024-01-20 19:00',
        arrivalTime: '2024-01-21 06:00',
        duration: 11,
        price: 110000,
        bus: {
            number: 'BUS004',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 5,
        departure: 'Toshkent',
        arrival: 'Nukus',
        departureTime: '2024-01-20 18:00',
        arrivalTime: '2024-01-21 08:00',
        duration: 14,
        price: 130000,
        bus: {
            number: 'BUS005',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 6,
        departure: 'Toshkent',
        arrival: 'Andijon',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 7,
        price: 90000,
        bus: {
            number: 'BUS006',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 22
        }
    },
    {
        id: 7,
        departure: 'Toshkent',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 08:30',
        arrivalTime: '2024-01-20 14:30',
        duration: 6,
        price: 85000,
        bus: {
            number: 'BUS007',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 8,
        departure: 'Toshkent',
        arrival: 'Namangan',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 6,
        price: 80000,
        bus: {
            number: 'BUS008',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 9,
        departure: 'Toshkent',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 5,
        price: 70000,
        bus: {
            number: 'BUS009',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 36,
            availableSeats: 24
        }
    },
    {
        id: 10,
        departure: 'Toshkent',
        arrival: 'Termiz',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 9,
        price: 100000,
        bus: {
            number: 'BUS010',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Meal'],
            seats: 34,
            availableSeats: 20
        }
    },
    {
        id: 11,
        departure: 'Toshkent',
        arrival: 'Guliston',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS011',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 12,
        departure: 'Toshkent',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS012',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 13,
        departure: 'Toshkent',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 5,
        price: 65000,
        bus: {
            number: 'BUS013',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 14,
        departure: 'Toshkent',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 1,
        price: 15000,
        bus: {
            number: 'BUS014',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 20,
            availableSeats: 15
        }
    },

    // SAMARQANDdan boshqa viloyatlarga (14 ta)
    {
        id: 15,
        departure: 'Samarqand',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 4,
        price: 60000,
        bus: {
            number: 'BUS015',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 16,
        departure: 'Samarqand',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 12:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS016',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 38,
            availableSeats: 25
        }
    },
    {
        id: 17,
        departure: 'Samarqand',
        arrival: 'Xiva',
        departureTime: '2024-01-20 21:00',
        arrivalTime: '2024-01-21 06:00',
        duration: 9,
        price: 85000,
        bus: {
            number: 'BUS017',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Blanket'],
            seats: 30,
            availableSeats: 18
        }
    },
    {
        id: 18,
        departure: 'Samarqand',
        arrival: 'Urganch',
        departureTime: '2024-01-20 20:00',
        arrivalTime: '2024-01-21 04:00',
        duration: 8,
        price: 80000,
        bus: {
            number: 'BUS018',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 19,
        departure: 'Samarqand',
        arrival: 'Nukus',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 10,
        price: 95000,
        bus: {
            number: 'BUS019',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 20,
        departure: 'Samarqand',
        arrival: 'Andijon',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 10,
        price: 110000,
        bus: {
            number: 'BUS020',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal'],
            seats: 35,
            availableSeats: 22
        }
    },
    {
        id: 21,
        departure: 'Samarqand',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 11,
        price: 115000,
        bus: {
            number: 'BUS021',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 22,
        departure: 'Samarqand',
        arrival: 'Namangan',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 10,
        price: 105000,
        bus: {
            number: 'BUS022',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 23,
        departure: 'Samarqand',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS023',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 24,
        departure: 'Samarqand',
        arrival: 'Termiz',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 6,
        price: 70000,
        bus: {
            number: 'BUS024',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 25,
        departure: 'Samarqand',
        arrival: 'Guliston',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 5,
        price: 60000,
        bus: {
            number: 'BUS025',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 26,
        departure: 'Samarqand',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 12:00',
        duration: 2,
        price: 25000,
        bus: {
            number: 'BUS026',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 25,
            availableSeats: 20
        }
    },
    {
        id: 27,
        departure: 'Samarqand',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 4,
        price: 50000,
        bus: {
            number: 'BUS027',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 28,
        departure: 'Samarqand',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 6,
        price: 65000,
        bus: {
            number: 'BUS028',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },

    // BUXOROdan boshqa viloyatlarga (14 ta)
    {
        id: 29,
        departure: 'Buxoro',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 6,
        price: 85000,
        bus: {
            number: 'BUS029',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Snacks'],
            seats: 30,
            availableSeats: 15
        }
    },
    {
        id: 30,
        departure: 'Buxoro',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS030',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 36,
            availableSeats: 24
        }
    },
    {
        id: 31,
        departure: 'Buxoro',
        arrival: 'Xiva',
        departureTime: '2024-01-20 19:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 6,
        price: 60000,
        bus: {
            number: 'BUS031',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 32,
        departure: 'Buxoro',
        arrival: 'Urganch',
        departureTime: '2024-01-20 18:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 6,
        price: 58000,
        bus: {
            number: 'BUS032',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 33,
        departure: 'Buxoro',
        arrival: 'Nukus',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 7,
        price: 75000,
        bus: {
            number: 'BUS033',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 34,
        departure: 'Buxoro',
        arrival: 'Andijon',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 13,
        price: 125000,
        bus: {
            number: 'BUS034',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 35,
        departure: 'Buxoro',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 13,
        price: 128000,
        bus: {
            number: 'BUS035',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 36,
        departure: 'Buxoro',
        arrival: 'Namangan',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 12,
        price: 120000,
        bus: {
            number: 'BUS036',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 37,
        departure: 'Buxoro',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 4,
        price: 48000,
        bus: {
            number: 'BUS037',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 38,
        departure: 'Buxoro',
        arrival: 'Termiz',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 7,
        price: 78000,
        bus: {
            number: 'BUS038',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 39,
        departure: 'Buxoro',
        arrival: 'Guliston',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 85000,
        bus: {
            number: 'BUS039',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 40,
        departure: 'Buxoro',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 5,
        price: 55000,
        bus: {
            number: 'BUS040',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 41,
        departure: 'Buxoro',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 35000,
        bus: {
            number: 'BUS041',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 42,
        departure: 'Buxoro',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 7,
        price: 80000,
        bus: {
            number: 'BUS042',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },

    // XIVAdan boshqa viloyatlarga (14 ta)
    {
        id: 43,
        departure: 'Xiva',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 20:00',
        arrivalTime: '2024-01-21 08:00',
        duration: 12,
        price: 120000,
        bus: {
            number: 'BUS043',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 44,
        departure: 'Xiva',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 21:00',
        arrivalTime: '2024-01-21 06:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS044',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Blanket'],
            seats: 30,
            availableSeats: 18
        }
    },
    {
        id: 45,
        departure: 'Xiva',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 19:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 6,
        price: 65000,
        bus: {
            number: 'BUS045',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 46,
        departure: 'Xiva',
        arrival: 'Urganch',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 08:30',
        duration: 0.5,
        price: 10000,
        bus: {
            number: 'BUS046',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 20,
            availableSeats: 15
        }
    },
    {
        id: 47,
        departure: 'Xiva',
        arrival: 'Nukus',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 6,
        price: 60000,
        bus: {
            number: 'BUS047',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 48,
        departure: 'Xiva',
        arrival: 'Andijon',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 19,
        price: 180000,
        bus: {
            number: 'BUS048',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 49,
        departure: 'Xiva',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 20,
        price: 185000,
        bus: {
            number: 'BUS049',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 50,
        departure: 'Xiva',
        arrival: 'Namangan',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 19,
        price: 178000,
        bus: {
            number: 'BUS050',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 51,
        departure: 'Xiva',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS051',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 52,
        departure: 'Xiva',
        arrival: 'Termiz',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 12,
        price: 115000,
        bus: {
            number: 'BUS052',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 53,
        departure: 'Xiva',
        arrival: 'Guliston',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 14,
        price: 135000,
        bus: {
            number: 'BUS053',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 54,
        departure: 'Xiva',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 11,
        price: 110000,
        bus: {
            number: 'BUS054',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 55,
        departure: 'Xiva',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 8,
        price: 85000,
        bus: {
            number: 'BUS055',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 56,
        departure: 'Xiva',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-21 04:00',
        duration: 12,
        price: 120000,
        bus: {
            number: 'BUS056',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },

    // URGANCHdan boshqa viloyatlarga (14 ta)
    {
        id: 57,
        departure: 'Urganch',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 19:00',
        arrivalTime: '2024-01-21 06:00',
        duration: 11,
        price: 105000,
        bus: {
            number: 'BUS057',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 58,
        departure: 'Urganch',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 20:00',
        arrivalTime: '2024-01-21 04:00',
        duration: 8,
        price: 85000,
        bus: {
            number: 'BUS058',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 59,
        departure: 'Urganch',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 18:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 6,
        price: 62000,
        bus: {
            number: 'BUS059',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 60,
        departure: 'Urganch',
        arrival: 'Xiva',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 09:30',
        duration: 0.5,
        price: 10000,
        bus: {
            number: 'BUS060',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 22,
            availableSeats: 18
        }
    },
    {
        id: 61,
        departure: 'Urganch',
        arrival: 'Nukus',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 15:30',
        duration: 5.5,
        price: 55000,
        bus: {
            number: 'BUS061',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 62,
        departure: 'Urganch',
        arrival: 'Andijon',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 02:30',
        duration: 18.5,
        price: 175000,
        bus: {
            number: 'BUS062',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 63,
        departure: 'Urganch',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 04:30',
        duration: 19.5,
        price: 180000,
        bus: {
            number: 'BUS063',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 64,
        departure: 'Urganch',
        arrival: 'Namangan',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-21 04:30',
        duration: 18.5,
        price: 172000,
        bus: {
            number: 'BUS064',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 65,
        departure: 'Urganch',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:30',
        duration: 8.5,
        price: 90000,
        bus: {
            number: 'BUS065',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 66,
        departure: 'Urganch',
        arrival: 'Termiz',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:30',
        duration: 11.5,
        price: 110000,
        bus: {
            number: 'BUS066',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 67,
        departure: 'Urganch',
        arrival: 'Guliston',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 02:30',
        duration: 13.5,
        price: 130000,
        bus: {
            number: 'BUS067',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 68,
        departure: 'Urganch',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-21 00:30',
        duration: 10.5,
        price: 105000,
        bus: {
            number: 'BUS068',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 69,
        departure: 'Urganch',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 22:30',
        duration: 7.5,
        price: 80000,
        bus: {
            number: 'BUS069',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 70,
        departure: 'Urganch',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-21 03:30',
        duration: 11.5,
        price: 115000,
        bus: {
            number: 'BUS070',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },

    // NUKUSdan boshqa viloyatlarga (14 ta)
    {
        id: 71,
        departure: 'Nukus',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 18:00',
        arrivalTime: '2024-01-21 08:00',
        duration: 14,
        price: 135000,
        bus: {
            number: 'BUS071',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 72,
        departure: 'Nukus',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 10,
        price: 98000,
        bus: {
            number: 'BUS072',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 73,
        departure: 'Nukus',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 7,
        price: 78000,
        bus: {
            number: 'BUS073',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 74,
        departure: 'Nukus',
        arrival: 'Xiva',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 6,
        price: 62000,
        bus: {
            number: 'BUS074',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 75,
        departure: 'Nukus',
        arrival: 'Urganch',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 15:30',
        duration: 5.5,
        price: 58000,
        bus: {
            number: 'BUS075',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 76,
        departure: 'Nukus',
        arrival: 'Andijon',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 20,
        price: 185000,
        bus: {
            number: 'BUS076',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 77,
        departure: 'Nukus',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 21,
        price: 190000,
        bus: {
            number: 'BUS077',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 78,
        departure: 'Nukus',
        arrival: 'Namangan',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 20,
        price: 183000,
        bus: {
            number: 'BUS078',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 79,
        departure: 'Nukus',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 95000,
        bus: {
            number: 'BUS079',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 80,
        departure: 'Nukus',
        arrival: 'Termiz',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 13,
        price: 120000,
        bus: {
            number: 'BUS080',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 81,
        departure: 'Nukus',
        arrival: 'Guliston',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 15,
        price: 140000,
        bus: {
            number: 'BUS081',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 82,
        departure: 'Nukus',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 12,
        price: 115000,
        bus: {
            number: 'BUS082',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 83,
        departure: 'Nukus',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 9,
        price: 88000,
        bus: {
            number: 'BUS083',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 84,
        departure: 'Nukus',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 14,
        price: 130000,
        bus: {
            number: 'BUS084',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },

    // ANDIJONdan boshqa viloyatlarga (14 ta)
    {
        id: 85,
        departure: 'Andijon',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 7,
        price: 90000,
        bus: {
            number: 'BUS085',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 22
        }
    },
    {
        id: 86,
        departure: 'Andijon',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 10,
        price: 110000,
        bus: {
            number: 'BUS086',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal'],
            seats: 35,
            availableSeats: 22
        }
    },
    {
        id: 87,
        departure: 'Andijon',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 13,
        price: 128000,
        bus: {
            number: 'BUS087',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 88,
        departure: 'Andijon',
        arrival: 'Xiva',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 19,
        price: 185000,
        bus: {
            number: 'BUS088',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 89,
        departure: 'Andijon',
        arrival: 'Urganch',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 02:30',
        duration: 18.5,
        price: 180000,
        bus: {
            number: 'BUS089',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 90,
        departure: 'Andijon',
        arrival: 'Nukus',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 20,
        price: 190000,
        bus: {
            number: 'BUS090',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 91,
        departure: 'Andijon',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 10:00',
        duration: 1,
        price: 20000,
        bus: {
            number: 'BUS091',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 22,
            availableSeats: 18
        }
    },
    {
        id: 92,
        departure: 'Andijon',
        arrival: 'Namangan',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 11:00',
        duration: 1,
        price: 18000,
        bus: {
            number: 'BUS092',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 20,
            availableSeats: 16
        }
    },
    {
        id: 93,
        departure: 'Andijon',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 12,
        price: 115000,
        bus: {
            number: 'BUS093',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 94,
        departure: 'Andijon',
        arrival: 'Termiz',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 15,
        price: 145000,
        bus: {
            number: 'BUS094',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 95,
        departure: 'Andijon',
        arrival: 'Guliston',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 105000,
        bus: {
            number: 'BUS095',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 96,
        departure: 'Andijon',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 85000,
        bus: {
            number: 'BUS096',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 97,
        departure: 'Andijon',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 11,
        price: 110000,
        bus: {
            number: 'BUS097',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 98,
        departure: 'Andijon',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 80000,
        bus: {
            number: 'BUS098',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },

    // FARGʻONAdan boshqa viloyatlarga (14 ta)
    {
        id: 99,
        departure: 'Fargʻona',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 08:30',
        arrivalTime: '2024-01-20 14:30',
        duration: 6,
        price: 85000,
        bus: {
            number: 'BUS099',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 100,
        departure: 'Fargʻona',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 11,
        price: 118000,
        bus: {
            number: 'BUS100',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 101,
        departure: 'Fargʻona',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 13,
        price: 130000,
        bus: {
            number: 'BUS101',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 102,
        departure: 'Fargʻona',
        arrival: 'Xiva',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 20,
        price: 190000,
        bus: {
            number: 'BUS102',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 103,
        departure: 'Fargʻona',
        arrival: 'Urganch',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 04:30',
        duration: 19.5,
        price: 185000,
        bus: {
            number: 'BUS103',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 104,
        departure: 'Fargʻona',
        arrival: 'Nukus',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 21,
        price: 195000,
        bus: {
            number: 'BUS104',
            type: 'VIP',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Snacks', 'Blanket'],
            seats: 32,
            availableSeats: 18
        }
    },
    {
        id: 105,
        departure: 'Fargʻona',
        arrival: 'Andijon',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 1,
        price: 20000,
        bus: {
            number: 'BUS105',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 22,
            availableSeats: 20
        }
    },
    {
        id: 106,
        departure: 'Fargʻona',
        arrival: 'Namangan',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 12:30',
        duration: 1.5,
        price: 25000,
        bus: {
            number: 'BUS106',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 30
        }
    },
    {
        id: 107,
        departure: 'Fargʻona',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 13,
        price: 125000,
        bus: {
            number: 'BUS107',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 108,
        departure: 'Fargʻona',
        arrival: 'Termiz',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 16,
        price: 150000,
        bus: {
            number: 'BUS108',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 109,
        departure: 'Fargʻona',
        arrival: 'Guliston',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 11,
        price: 110000,
        bus: {
            number: 'BUS109',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 110,
        departure: 'Fargʻona',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS110',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 111,
        departure: 'Fargʻona',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 12,
        price: 115000,
        bus: {
            number: 'BUS111',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 112,
        departure: 'Fargʻona',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 82000,
        bus: {
            number: 'BUS112',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },

    // NAMANGANdan boshqa viloyatlarga (14 ta)
    {
        id: 113,
        departure: 'Namangan',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 6,
        price: 80000,
        bus: {
            number: 'BUS113',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 42,
            availableSeats: 28
        }
    },
    {
        id: 114,
        departure: 'Namangan',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 10,
        price: 108000,
        bus: {
            number: 'BUS114',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 115,
        departure: 'Namangan',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 12,
        price: 122000,
        bus: {
            number: 'BUS115',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 116,
        departure: 'Namangan',
        arrival: 'Xiva',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 19,
        price: 182000,
        bus: {
            number: 'BUS116',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 117,
        departure: 'Namangan',
        arrival: 'Urganch',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-21 04:30',
        duration: 18.5,
        price: 177000,
        bus: {
            number: 'BUS117',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 118,
        departure: 'Namangan',
        arrival: 'Nukus',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 20,
        price: 187000,
        bus: {
            number: 'BUS118',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 119,
        departure: 'Namangan',
        arrival: 'Andijon',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 1,
        price: 18000,
        bus: {
            number: 'BUS119',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 20,
            availableSeats: 17
        }
    },
    {
        id: 120,
        departure: 'Namangan',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 14:30',
        duration: 1.5,
        price: 25000,
        bus: {
            number: 'BUS120',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 32
        }
    },
    {
        id: 121,
        departure: 'Namangan',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 12,
        price: 118000,
        bus: {
            number: 'BUS121',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 122,
        departure: 'Namangan',
        arrival: 'Termiz',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 15,
        price: 148000,
        bus: {
            number: 'BUS122',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 123,
        departure: 'Namangan',
        arrival: 'Guliston',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 108000,
        bus: {
            number: 'BUS123',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 124,
        departure: 'Namangan',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 88000,
        bus: {
            number: 'BUS124',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 125,
        departure: 'Namangan',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 11,
        price: 115000,
        bus: {
            number: 'BUS125',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 126,
        departure: 'Namangan',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 85000,
        bus: {
            number: 'BUS126',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },

    // QARSHIdan boshqa viloyatlarga (14 ta)
    {
        id: 127,
        departure: 'Qarshi',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 15:00',
        duration: 5,
        price: 70000,
        bus: {
            number: 'BUS127',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 36,
            availableSeats: 24
        }
    },
    {
        id: 128,
        departure: 'Qarshi',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS128',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 129,
        departure: 'Qarshi',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 4,
        price: 48000,
        bus: {
            number: 'BUS129',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 130,
        departure: 'Qarshi',
        arrival: 'Xiva',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 98000,
        bus: {
            number: 'BUS130',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 131,
        departure: 'Qarshi',
        arrival: 'Urganch',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:30',
        duration: 8.5,
        price: 92000,
        bus: {
            number: 'BUS131',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 132,
        departure: 'Qarshi',
        arrival: 'Nukus',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 98000,
        bus: {
            number: 'BUS132',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 133,
        departure: 'Qarshi',
        arrival: 'Andijon',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 12,
        price: 118000,
        bus: {
            number: 'BUS133',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Water'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 134,
        departure: 'Qarshi',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 13,
        price: 128000,
        bus: {
            number: 'BUS134',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 135,
        departure: 'Qarshi',
        arrival: 'Namangan',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 12,
        price: 120000,
        bus: {
            number: 'BUS135',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 136,
        departure: 'Qarshi',
        arrival: 'Termiz',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS136',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 38,
            availableSeats: 25
        }
    },
    {
        id: 137,
        departure: 'Qarshi',
        arrival: 'Guliston',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 6,
        price: 65000,
        bus: {
            number: 'BUS137',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 138,
        departure: 'Qarshi',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 5,
        price: 55000,
        bus: {
            number: 'BUS138',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 139,
        departure: 'Qarshi',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 6,
        price: 68000,
        bus: {
            number: 'BUS139',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 140,
        departure: 'Qarshi',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 7,
        price: 78000,
        bus: {
            number: 'BUS140',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },

    // TERMIZdan boshqa viloyatlarga (14 ta)
    {
        id: 141,
        departure: 'Termiz',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 9,
        price: 100000,
        bus: {
            number: 'BUS141',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'USB Charger', 'Meal'],
            seats: 34,
            availableSeats: 20
        }
    },
    {
        id: 142,
        departure: 'Termiz',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 08:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 6,
        price: 72000,
        bus: {
            number: 'BUS142',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 143,
        departure: 'Termiz',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 7,
        price: 80000,
        bus: {
            number: 'BUS143',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 144,
        departure: 'Termiz',
        arrival: 'Xiva',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 12,
        price: 118000,
        bus: {
            number: 'BUS144',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 145,
        departure: 'Termiz',
        arrival: 'Urganch',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:30',
        duration: 11.5,
        price: 113000,
        bus: {
            number: 'BUS145',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 146,
        departure: 'Termiz',
        arrival: 'Nukus',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 13,
        price: 123000,
        bus: {
            number: 'BUS146',
            type: 'Express',
            amenities: ['WiFi', 'Air Condition', 'Water'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 147,
        departure: 'Termiz',
        arrival: 'Andijon',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 15,
        price: 148000,
        bus: {
            number: 'BUS147',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 148,
        departure: 'Termiz',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 16,
        price: 153000,
        bus: {
            number: 'BUS148',
            type: 'Luxury',
            amenities: ['WiFi', 'Air Condition', 'TV', 'Meal', 'Blanket'],
            seats: 35,
            availableSeats: 20
        }
    },
    {
        id: 149,
        departure: 'Termiz',
        arrival: 'Namangan',
        departureTime: '2024-01-20 09:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 15,
        price: 151000,
        bus: {
            number: 'BUS149',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 150,
        departure: 'Termiz',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS150',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 38,
            availableSeats: 25
        }
    },
    {
        id: 151,
        departure: 'Termiz',
        arrival: 'Guliston',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS151',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 152,
        departure: 'Termiz',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 8,
        price: 85000,
        bus: {
            number: 'BUS152',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 153,
        departure: 'Termiz',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 92000,
        bus: {
            number: 'BUS153',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 154,
        departure: 'Termiz',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS154',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },

    // GULISTONdan boshqa viloyatlarga (14 ta)
    {
        id: 155,
        departure: 'Guliston',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS155',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 156,
        departure: 'Guliston',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 5,
        price: 62000,
        bus: {
            number: 'BUS156',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 157,
        departure: 'Guliston',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 88000,
        bus: {
            number: 'BUS157',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 158,
        departure: 'Guliston',
        arrival: 'Xiva',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 14,
        price: 138000,
        bus: {
            number: 'BUS158',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 159,
        departure: 'Guliston',
        arrival: 'Urganch',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 02:30',
        duration: 13.5,
        price: 133000,
        bus: {
            number: 'BUS159',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 160,
        departure: 'Guliston',
        arrival: 'Nukus',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 03:00',
        duration: 15,
        price: 143000,
        bus: {
            number: 'BUS160',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 161,
        departure: 'Guliston',
        arrival: 'Andijon',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 108000,
        bus: {
            number: 'BUS161',
            type: 'Standard',
            amenities: ['Air Condition', 'TV'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 162,
        departure: 'Guliston',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 11,
        price: 113000,
        bus: {
            number: 'BUS162',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 163,
        departure: 'Guliston',
        arrival: 'Namangan',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 10,
        price: 110000,
        bus: {
            number: 'BUS163',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 164,
        departure: 'Guliston',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 6,
        price: 67000,
        bus: {
            number: 'BUS164',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 165,
        departure: 'Guliston',
        arrival: 'Termiz',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 9,
        price: 98000,
        bus: {
            number: 'BUS165',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 166,
        departure: 'Guliston',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 2,
        price: 30000,
        bus: {
            number: 'BUS166',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 25,
            availableSeats: 20
        }
    },
    {
        id: 167,
        departure: 'Guliston',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 5,
        price: 58000,
        bus: {
            number: 'BUS167',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 168,
        departure: 'Guliston',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS168',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },

    // JIZZAXdan boshqa viloyatlarga (14 ta)
    {
        id: 169,
        departure: 'Jizzax',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS169',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 170,
        departure: 'Jizzax',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 12:00',
        duration: 2,
        price: 25000,
        bus: {
            number: 'BUS170',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 25,
            availableSeats: 20
        }
    },
    {
        id: 171,
        departure: 'Jizzax',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 5,
        price: 58000,
        bus: {
            number: 'BUS171',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 172,
        departure: 'Jizzax',
        arrival: 'Xiva',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 11,
        price: 113000,
        bus: {
            number: 'BUS172',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 173,
        departure: 'Jizzax',
        arrival: 'Urganch',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-21 00:30',
        duration: 10.5,
        price: 108000,
        bus: {
            number: 'BUS173',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 174,
        departure: 'Jizzax',
        arrival: 'Nukus',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-21 01:00',
        duration: 12,
        price: 118000,
        bus: {
            number: 'BUS174',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 175,
        departure: 'Jizzax',
        arrival: 'Andijon',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 88000,
        bus: {
            number: 'BUS175',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 176,
        departure: 'Jizzax',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 98000,
        bus: {
            number: 'BUS176',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 177,
        departure: 'Jizzax',
        arrival: 'Namangan',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 8,
        price: 90000,
        bus: {
            number: 'BUS177',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 178,
        departure: 'Jizzax',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 5,
        price: 58000,
        bus: {
            number: 'BUS178',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 179,
        departure: 'Jizzax',
        arrival: 'Termiz',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 8,
        price: 88000,
        bus: {
            number: 'BUS179',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 180,
        departure: 'Jizzax',
        arrival: 'Guliston',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 2,
        price: 30000,
        bus: {
            number: 'BUS180',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 25,
            availableSeats: 20
        }
    },
    {
        id: 181,
        departure: 'Jizzax',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 3,
        price: 40000,
        bus: {
            number: 'BUS181',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 182,
        departure: 'Jizzax',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 3,
        price: 42000,
        bus: {
            number: 'BUS182',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },

    // NAVOIYdan boshqa viloyatlarga (14 ta)
    {
        id: 183,
        departure: 'Navoiy',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 16:00',
        duration: 5,
        price: 65000,
        bus: {
            number: 'BUS183',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 184,
        departure: 'Navoiy',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 4,
        price: 52000,
        bus: {
            number: 'BUS184',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 185,
        departure: 'Navoiy',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 3,
        price: 38000,
        bus: {
            number: 'BUS185',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 38,
            availableSeats: 24
        }
    },
    {
        id: 186,
        departure: 'Navoiy',
        arrival: 'Xiva',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 8,
        price: 88000,
        bus: {
            number: 'BUS186',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 187,
        departure: 'Navoiy',
        arrival: 'Urganch',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 22:30',
        duration: 7.5,
        price: 82000,
        bus: {
            number: 'BUS187',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 188,
        departure: 'Navoiy',
        arrival: 'Nukus',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 9,
        price: 90000,
        bus: {
            number: 'BUS188',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 189,
        departure: 'Navoiy',
        arrival: 'Andijon',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 11,
        price: 113000,
        bus: {
            number: 'BUS189',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 190,
        departure: 'Navoiy',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-21 00:00',
        duration: 12,
        price: 118000,
        bus: {
            number: 'BUS190',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 191,
        departure: 'Navoiy',
        arrival: 'Namangan',
        departureTime: '2024-01-20 12:00',
        arrivalTime: '2024-01-20 23:00',
        duration: 11,
        price: 118000,
        bus: {
            number: 'BUS191',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 192,
        departure: 'Navoiy',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 14:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 6,
        price: 70000,
        bus: {
            number: 'BUS192',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 193,
        departure: 'Navoiy',
        arrival: 'Termiz',
        departureTime: '2024-01-20 11:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 9,
        price: 95000,
        bus: {
            number: 'BUS193',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 194,
        departure: 'Navoiy',
        arrival: 'Guliston',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 5,
        price: 60000,
        bus: {
            number: 'BUS194',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 195,
        departure: 'Navoiy',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 18:00',
        duration: 3,
        price: 42000,
        bus: {
            number: 'BUS195',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },
    {
        id: 196,
        departure: 'Navoiy',
        arrival: 'Chirchiq',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 5,
        price: 62000,
        bus: {
            number: 'BUS196',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    },

    // CHIRCHIQdan boshqa viloyatlarga (14 ta)
    {
        id: 197,
        departure: 'Chirchiq',
        arrival: 'Toshkent',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 17:00',
        duration: 1,
        price: 15000,
        bus: {
            number: 'BUS197',
            type: 'Mini Bus',
            amenities: ['Air Condition'],
            seats: 20,
            availableSeats: 15
        }
    },
    {
        id: 198,
        departure: 'Chirchiq',
        arrival: 'Samarqand',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 6,
        price: 68000,
        bus: {
            number: 'BUS198',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 199,
        departure: 'Chirchiq',
        arrival: 'Buxoro',
        departureTime: '2024-01-20 07:00',
        arrivalTime: '2024-01-20 14:00',
        duration: 7,
        price: 82000,
        bus: {
            number: 'BUS199',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 200,
        departure: 'Chirchiq',
        arrival: 'Xiva',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-21 04:00',
        duration: 12,
        price: 123000,
        bus: {
            number: 'BUS200',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 201,
        departure: 'Chirchiq',
        arrival: 'Urganch',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-21 03:30',
        duration: 11.5,
        price: 118000,
        bus: {
            number: 'BUS201',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 202,
        departure: 'Chirchiq',
        arrival: 'Nukus',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-21 05:00',
        duration: 14,
        price: 133000,
        bus: {
            number: 'BUS202',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi', 'Blanket'],
            seats: 40,
            availableSeats: 25
        }
    },
    {
        id: 203,
        departure: 'Chirchiq',
        arrival: 'Andijon',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 83000,
        bus: {
            number: 'BUS203',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 204,
        departure: 'Chirchiq',
        arrival: 'Fargʻona',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 85000,
        bus: {
            number: 'BUS204',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 205,
        departure: 'Chirchiq',
        arrival: 'Namangan',
        departureTime: '2024-01-20 13:00',
        arrivalTime: '2024-01-20 20:00',
        duration: 7,
        price: 88000,
        bus: {
            number: 'BUS205',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 206,
        departure: 'Chirchiq',
        arrival: 'Qarshi',
        departureTime: '2024-01-20 15:00',
        arrivalTime: '2024-01-20 22:00',
        duration: 7,
        price: 80000,
        bus: {
            number: 'BUS206',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 45,
            availableSeats: 30
        }
    },
    {
        id: 207,
        departure: 'Chirchiq',
        arrival: 'Termiz',
        departureTime: '2024-01-20 10:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 9,
        price: 98000,
        bus: {
            number: 'BUS207',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 208,
        departure: 'Chirchiq',
        arrival: 'Guliston',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 3,
        price: 42000,
        bus: {
            number: 'BUS208',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 44,
            availableSeats: 32
        }
    },
    {
        id: 209,
        departure: 'Chirchiq',
        arrival: 'Jizzax',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 19:00',
        duration: 3,
        price: 45000,
        bus: {
            number: 'BUS209',
            type: 'Comfort',
            amenities: ['Air Condition', 'WiFi'],
            seats: 40,
            availableSeats: 26
        }
    },
    {
        id: 210,
        departure: 'Chirchiq',
        arrival: 'Navoiy',
        departureTime: '2024-01-20 16:00',
        arrivalTime: '2024-01-20 21:00',
        duration: 5,
        price: 65000,
        bus: {
            number: 'BUS210',
            type: 'Standard',
            amenities: ['Air Condition'],
            seats: 46,
            availableSeats: 30
        }
    }
];

console.log(`Jami marshrutlar: ${demoRoutes.length} ta`);
console.log(`Shaharlar soni: 15 ta`);
console.log(`Maksimal mumkin bo'lgan yo'nalishlar: 15 × 14 = 210 ta`);

let currentLanguage = 'uz';
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Sayt yuklanganda
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
        }, 500);
    }, 1500);

    initializeApp();
    updateAuthUI();
    populateCities();
    loadPopularRoutes();
    initializeDatePicker();
});

function initializeApp() {
    // Tilni o'rnatish
    const savedLang = localStorage.getItem('language') || 'uz';
    changeLanguage(savedLang);
    
    // Sana cheklovi
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departureDate').min = today;
    document.getElementById('departureDate').value = today;
    
    // Qidiruv formasi
    document.getElementById('searchForm').addEventListener('submit', searchRoutes);
    
    // Shahar tanlashda avtomatik to'ldirish
    document.getElementById('departureCity').addEventListener('change', function() {
        const arrivalSelect = document.getElementById('arrivalCity');
        const selectedCity = this.value;
        
        // Tanlangan shaharni olib tashlash
        Array.from(arrivalSelect.options).forEach(option => {
            option.style.display = 'block';
            if (option.value === selectedCity) {
                option.style.display = 'none';
            }
        });
    });
}

function populateCities() {
    const departureSelect = document.getElementById('departureCity');
    const arrivalSelect = document.getElementById('arrivalCity');
    
    cities.forEach(city => {
        const option1 = document.createElement('option');
        option1.value = city.name;
        option1.textContent = `${city.name} (${city.region})`;
        
        const option2 = option1.cloneNode(true);
        
        departureSelect.appendChild(option1);
        arrivalSelect.appendChild(option2);
    });
}

function loadPopularRoutes() {
    const popularRoutesContainer = document.getElementById('popularRoutes');
    
    const popularRoutes = [
        { from: 'Toshkent', to: 'Samarqand', price: '60,000', duration: '4 soat' },
        { from: 'Toshkent', to: 'Buxoro', price: '85,000', duration: '6 soat' },
        { from: 'Samarqand', to: 'Buxoro', price: '45,000', duration: '3 soat' },
        { from: 'Toshkent', to: 'Xiva', price: '120,000', duration: '12 soat' },
        { from: 'Andijon', to: 'Toshkent', price: '90,000', duration: '7 soat' },
        { from: 'Fargʻona', to: 'Samarqand', price: '75,000', duration: '6 soat' }
    ];
    
    popularRoutesContainer.innerHTML = popularRoutes.map(route => `
        <div class="col-md-6 col-lg-4">
            <div class="route-card">
                <div class="route-image">
                    <i class="fas fa-route"></i>
                </div>
                <div class="route-content">
                    <h5 class="route-title">${route.from} → ${route.to}</h5>
                    <div class="route-price">${route.price} UZS</div>
                    <div class="route-info">
                        <span><i class="fas fa-clock"></i> ${route.duration}</span>
                        <span><i class="fas fa-bus"></i> Luxury</span>
                    </div>
                    <button class="btn btn-primary route-btn" onclick="setRoute('${route.from}', '${route.to}')">
                        <i class="fas fa-ticket-alt me-1"></i>
                        ${translations[currentLanguage].bookNow}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function setRoute(from, to) {
    document.getElementById('departureCity').value = from;
    document.getElementById('arrivalCity').value = to;
    document.getElementById('searchForm').scrollIntoView({ behavior: 'smooth' });
}

async function searchRoutes(e) {
    e.preventDefault();
    
    const departure = document.getElementById('departureCity').value;
    const arrival = document.getElementById('arrivalCity').value;
    const date = document.getElementById('departureDate').value;
    
    if (!departure || !arrival) {
        showAlert('Iltimos, shaharni tanlang', 'warning');
        return;
    }
    
    if (departure === arrival) {
        showAlert('Joʻnash va kelish shaharlari bir xil boʻlishi mumkin emas', 'warning');
        return;
    }
    
    // Loading ko'rsatish
    showLoading(true);
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const results = demoRoutes.filter(route => 
            route.departure === departure && 
            route.arrival === arrival
        );
        
        displayRoutes(results);
        
        // Results bo'limiga o'tish
        document.getElementById('results').style.display = 'block';
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error:', error);
        showAlert('Xatolik yuz berdi, qayta urinib koʻring', 'danger');
    } finally {
        showLoading(false);
    }
}

function displayRoutes(routes) {
    const routesList = document.getElementById('routesList');
    const resultsCount = document.getElementById('resultsCount');
    
    if (routes.length === 0) {
        routesList.innerHTML = `
            <div class="col-12">
                <div class="text-center py-5">
                    <i class="fas fa-route fa-3x text-muted mb-3"></i>
                    <h4 class="text-muted">${translations[currentLanguage].noRoutes}</h4>
                    <p class="text-muted">Boshqa sanani tanlab ko'ring yoki boshqa marshrutlarni ko'ring</p>
                </div>
            </div>
        `;
        resultsCount.textContent = '0 marshrut topildi';
        return;
    }
    
    resultsCount.textContent = `${routes.length} marshrut topildi`;
    
    routesList.innerHTML = routes.map(route => `
        <div class="col-12 mb-4 fade-in">
            <div class="route-result-card">
                <div class="route-result-header">
                    <div>
                        <h5 class="mb-1">${route.bus.type} - ${route.bus.number}</h5>
                        <small class="text-muted">
                            <i class="fas fa-user-friends me-1"></i>
                            ${route.bus.availableSeats} ${translations[currentLanguage].availableSeats}
                        </small>
                    </div>
                    <div class="text-end">
                        <span class="badge bg-primary fs-6">${route.price.toLocaleString()} UZS</span>
                    </div>
                </div>
                <div class="route-result-body">
                    <div class="route-time">
                        <div class="time">${route.departureTime.split(' ')[1]}</div>
                        <div class="date">${new Date(route.departureTime).toLocaleDateString()}</div>
                        <div class="city">${route.departure}</div>
                    </div>
                    
                    <div class="route-duration">
                        <i class="fas fa-clock fs-4 mb-2"></i>
                        <div>${route.duration} ${translations[currentLanguage].hours}</div>
                        <div class="text-muted">${translations[currentLanguage].duration}</div>
                    </div>
                    
                    <div class="route-time">
                        <div class="time">${route.arrivalTime.split(' ')[1]}</div>
                        <div class="date">${new Date(route.arrivalTime).toLocaleDateString()}</div>
                        <div class="city">${route.arrival}</div>
                    </div>
                    
                    <div class="text-center">
                        <button class="btn btn-primary btn-lg px-4" onclick="bookRoute(${route.id})">
                            <i class="fas fa-ticket-alt me-2"></i>
                            ${translations[currentLanguage].bookNow}
                        </button>
                        <div class="mt-2">
                            <small class="text-muted">${route.bus.amenities.join(' • ')}</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function bookRoute(routeId) {
    if (!currentUser) {
        showAlert(translations[currentLanguage].loginRequired, 'warning');
        setTimeout(() => {
            window.location.href = 'auth.html?redirect=booking';
        }, 2000);
        return;
    }
    
    const route = demoRoutes.find(r => r.id === routeId);
    if (!route) return;
    
    // Route ma'lumotlarini saqlash
    localStorage.setItem('selectedRoute', JSON.stringify(route));
    localStorage.setItem('selectedPassengers', document.getElementById('passengers').value);
    
    // Booking sahifasiga o'tish
    window.location.href = 'booking.html';
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Navbar tilni yangilash
    const langDropdown = document.getElementById('languageDropdown');
    if (langDropdown) {
        langDropdown.innerHTML = `<i class="fas fa-globe me-1"></i> ${lang.toUpperCase()}`;
    }
    
    // Matnlarni yangilash
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // HTML content bilan ishlash
    const elementsWithHtml = document.querySelectorAll('[data-translate-html]');
    elementsWithHtml.forEach(element => {
        const key = element.getAttribute('data-translate-html');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
}

function updateAuthUI() {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        authButtons.style.display = 'none';
        userMenu.style.display = 'block';
        userName.textContent = currentUser.username;
    } else {
        authButtons.style.display = 'flex';
        userMenu.style.display = 'none';
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    updateAuthUI();
    showAlert('Muvaffaqiyatli chiqildi', 'success');
}

function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '80px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

function showLoading(show) {
    const loadingDiv = document.getElementById('loadingScreen');
    if (show) {
        loadingDiv.style.display = 'flex';
        loadingDiv.style.opacity = '1';
    } else {
        loadingDiv.style.opacity = '0';
        setTimeout(() => {
            loadingDiv.style.display = 'none';
        }, 500);
    }
}

function initializeDatePicker() {
    const dateInput = document.getElementById('departureDate');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.value = tomorrow.toISOString().split('T')[0];
}

// Global funksiyalar
window.changeLanguage = changeLanguage;
window.logout = logout;
window.bookRoute = bookRoute;
window.setRoute = setRoute;