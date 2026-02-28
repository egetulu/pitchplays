// =====================================================
// PITCHPLAY ITALY — Mock Data Layer
// =====================================================

const PP_DATA = {
    currentUser: {
        id: 'u1',
        name: 'Marco Rossi',
        emoji: '⚡',
        position: 'CAM',
        city: 'Milan',
        rating: 87,
        nation: '🇮🇹',
        stats: {
            goals: 34,
            assists: 21,
            avgRating: 8.3,
            motm: 5,
            matches: 48
        },
        isMotm: true
    },

    pitches: [
        {
            id: 'p1', name: 'Arena Calcetto Milano', city: 'Milan',
            lat: 45.4654, lng: 9.1859, type: '5v5',
            surface: 'Artificial', price: '€18/pp', rating: 4.8,
            amenities: ['Floodlights', 'Showers', 'Bar'],
            openLobby: true, lobbyPlayers: 6, lobbyNeeded: 10,
            emoji: '🏟️'
        },
        {
            id: 'p2', name: 'Campo Verde Roma', city: 'Rome',
            lat: 41.9028, lng: 12.4964, type: '7v7',
            surface: 'Natural', price: '€15/pp', rating: 4.5,
            amenities: ['Parking', 'Showers'],
            openLobby: false, lobbyPlayers: 0, lobbyNeeded: 14,
            emoji: '⚽'
        },
        {
            id: 'p3', name: 'Calcetto Napoli Sud', city: 'Naples',
            lat: 40.8518, lng: 14.2681, type: '5v5',
            surface: 'Artificial', price: '€16/pp', rating: 4.7,
            amenities: ['Floodlights', 'Bar'],
            openLobby: true, lobbyPlayers: 8, lobbyNeeded: 10,
            emoji: '🌊'
        },
        {
            id: 'p4', name: 'Torino Sports Complex', city: 'Turin',
            lat: 45.0703, lng: 7.6869, type: '8v8',
            surface: 'Natural', price: '€20/pp', rating: 4.9,
            amenities: ['Floodlights', 'Showers', 'Bar', 'Parking'],
            openLobby: true, lobbyPlayers: 12, lobbyNeeded: 16,
            emoji: '🏅'
        },
        {
            id: 'p5', name: 'Firenze Campo Sportivo', city: 'Florence',
            lat: 43.7696, lng: 11.2558, type: '7v7',
            surface: 'Artificial', price: '€17/pp', rating: 4.6,
            amenities: ['Showers', 'Parking'],
            openLobby: false, lobbyPlayers: 0, lobbyNeeded: 14,
            emoji: '🌹'
        },
        {
            id: 'p6', name: 'Palermo Calcio Arena', city: 'Palermo',
            lat: 38.1157, lng: 13.3615, type: '5v5',
            surface: 'Natural', price: '€12/pp', rating: 4.3,
            amenities: ['Bar'],
            openLobby: true, lobbyPlayers: 4, lobbyNeeded: 10,
            emoji: '🌞'
        },
        {
            id: 'p7', name: 'Bologna Athletic Park', city: 'Bologna',
            lat: 44.4949, lng: 11.3426, type: '5v5',
            surface: 'Artificial', price: '€14/pp', rating: 4.4,
            amenities: ['Floodlights', 'Showers'],
            openLobby: false, lobbyPlayers: 0, lobbyNeeded: 10,
            emoji: '🔴'
        }
    ],

    matches: [
        {
            id: 'm1', pitchId: 'p1', pitchName: 'Arena Calcetto Milano',
            city: 'Milan', type: '5v5', date: '2026-03-01', time: '20:00',
            status: 'upcoming', countdown: '18:30',
            teamA: ['Marco R.', 'Luca B.', 'Andrea F.', 'Paolo M.', 'Gianni V.'],
            teamB: ['Stefano R.', 'Fabio L.', 'Davide C.', '?', '?'],
            score: null
        },
        {
            id: 'm2', pitchId: 'p3', pitchName: 'Calcetto Napoli Sud',
            city: 'Naples', type: '5v5', date: '2026-02-27', time: '19:00',
            status: 'locker_room', countdown: '24:00 left',
            teamA: ['Marco R.', 'Luca B.', 'Andrea F.', 'Paolo M.', 'Gianni V.'],
            teamB: ['Stefano R.', 'Fabio L.', 'Davide C.', 'Nico P.', 'Beppe A.'],
            score: { a: 4, b: 3 }
        },
        {
            id: 'm3', pitchId: 'p4', pitchName: 'Torino Sports Complex',
            city: 'Turin', type: '8v8', date: '2026-02-25', time: '18:00',
            status: 'completed',
            teamA: ['Marco R.', 'Luca B.', 'Andrea F.', 'Paolo M.', 'Gianni V.', 'Carlo S.', 'Enzo M.', 'Toni L.'],
            teamB: ['Stefano R.', 'Fabio L.', 'Davide C.', 'Nico P.', 'Beppe A.', 'Rino G.', 'Ale B.', 'Mirko D.'],
            score: { a: 6, b: 5 }
        }
    ],

    lockerRoomPlayers: [
        { id: 'u2', name: 'Luca Bianchi', emoji: '🦅', role: 'Teammate', goals: 2, assists: 1, rated: false },
        { id: 'u3', name: 'Andrea Ferrari', emoji: '🐺', role: 'Teammate', goals: 1, assists: 2, rated: false },
        { id: 'u4', name: 'Paolo Moretti', emoji: '🔥', role: 'Teammate', goals: 0, assists: 0, rated: false },
        { id: 'u5', name: 'Gianni Verdi', emoji: '⚡', role: 'Teammate', goals: 1, assists: 1, rated: false },
        { id: 'u6', name: 'Stefano Ricci', emoji: '🦁', role: 'Opponent', goals: 1, assists: 0, rated: false },
        { id: 'u7', name: 'Fabio Leone', emoji: '🐯', role: 'Opponent', goals: 2, assists: 1, rated: false },
    ],

    clips: [
        {
            id: 'c1', userId: 'u1', userName: 'Marco Rossi', userEmoji: '⚡',
            pitchName: 'Arena Calcetto Milano', city: 'Milan',
            caption: '🔥 Counter-attack rebound volley top bins! #Golazzo #Milan',
            likes: 847, comments: 63, duration: '0:12',
            tags: ['#Volley', '#TopBins', '#Calcetto']
        },
        {
            id: 'c2', userId: 'u3', userName: 'Andrea Ferrari', userEmoji: '🐺',
            pitchName: 'Torino Sports Complex', city: 'Turin',
            caption: 'The assist of the season? Maybe 👀 Throughball into space',
            likes: 1203, comments: 88, duration: '0:14',
            tags: ['#Assist', '#Throughball', '#Toronto']
        },
        {
            id: 'c3', userId: 'u6', userName: 'Stefano Ricci', userEmoji: '🦁',
            pitchName: 'Campo Verde Roma', city: 'Rome',
            caption: 'Rabona attempt in a REAL match. Worked. GG 💀',
            likes: 2491, comments: 204, duration: '0:11',
            tags: ['#Rabona', '#Roma', '#Insane']
        },
        {
            id: 'c4', userId: 'u2', userName: 'Luca Bianchi', userEmoji: '🦅',
            pitchName: 'Calcetto Napoli Sud', city: 'Naples',
            caption: 'Hat-trick and MOTM on the same night 🏆 Nothing better',
            likes: 672, comments: 45, duration: '0:13',
            tags: ['#HatTrick', '#MOTM', '#Napoli']
        },
        {
            id: 'c5', userId: 'u4', userName: 'Paolo Moretti', userEmoji: '🔥',
            pitchName: 'Firenze Campo Sportivo', city: 'Florence',
            caption: 'Last minute winner. The boys went crazy 😤🔥🔥',
            likes: 3102, comments: 315, duration: '0:10',
            tags: ['#LastMinute', '#Winner', '#Firenze']
        }
    ],

    comments: {
        c1: [
            { user: '🐺 Andrea', text: 'GOLAAAAZO BRO!! 🔥', time: '2m ago' },
            { user: '🦅 Luca', text: 'The technique was insane, how??', time: '5m ago' },
            { user: '🏅 Carlo', text: 'I was the keeper. Still hurts 😭', time: '12m ago' },
            { user: '⚽ Nico', text: 'Get this man a contract lmao', time: '18m ago' },
        ],
        c2: [
            { user: '⚡ Marco', text: 'Vision of a champion 👏', time: '1m ago' },
            { user: '🦁 Stefano', text: 'I died trying to track that run', time: '8m ago' },
            { user: '🔥 Paolo', text: 'This is why you play football 🤌', time: '22m ago' },
        ],
        c3: [
            { user: '⚡ Marco', text: 'Literally said "no way" out loud', time: '3m ago' },
            { user: '🦅 Luca', text: 'The audacity!! Legend 💀💀', time: '7m ago' },
            { user: '🐺 Andrea', text: 'If I tried that I would break my ankle', time: '14m ago' },
        ],
        c4: [
            { user: '🔥 Paolo', text: 'Deserved every one of those 🙌', time: '4m ago' },
            { user: '🌞 Ale', text: 'Hat trick in 5v5 is so hard respect', time: '16m ago' },
        ],
        c5: [
            { user: '⚡ Marco', text: 'WHAT A SCREAMER 😤', time: '2m ago' },
            { user: '🦁 Stefano', text: 'Keeper had no chance', time: '9m ago' },
            { user: '⚽ Nico', text: 'The celebration after was even better 😂', time: '30m ago' },
        ]
    },

    userClips: [
        { id: 'uc1', likes: 847, comments: 63 },
        { id: 'uc2', likes: 234, comments: 18 },
        { id: 'uc3', likes: 1103, comments: 92 },
        { id: 'uc4', likes: 432, comments: 35 },
        { id: 'uc5', likes: 291, comments: 24 },
        { id: 'uc6', likes: 678, comments: 51 },
        { id: 'uc7', likes: 145, comments: 11 },
        { id: 'uc8', likes: 923, comments: 78 },
        { id: 'uc9', likes: 362, comments: 29 },
    ]
};
