export type DemoSection =
    | 'tableau-de-bord'
    | 'mes-offres'
    | 'demandes-embauche'
    | 'profils-disponibles'
    | 'inventaire';

export const DEMO_OFFERS = [
    {
        id: 'o1',
        title: 'Sous-chef de cuisine',
        meta: 'Laval, Extra, 40 h par semaine',
        rate: '26,75 $',
        applications: 3,
        online: true,
    },
    {
        id: 'o2',
        title: 'Second de cuisine',
        meta: 'Québec, CDI, 15 h par semaine',
        rate: '27,30 $',
        applications: 0,
        online: true,
    },
    {
        id: 'o3',
        title: 'Responsable de salle',
        meta: 'Longueuil, CDI, 25 h par semaine',
        rate: '16,98 $',
        applications: 1,
        online: false,
    },
];

export const DEMO_REQUESTS = [
    {
        contract: 'Responsable de salle',
        meta: 'Longueuil, CDI, 16,98 $ par heure',
        people: [
            { name: 'Camille Tremblay', email: 'camille@exemple.ca', cv: true },
            { name: 'Mehdi Benali', email: 'mehdi@exemple.ca', cv: true },
        ],
    },
    {
        contract: 'Sous-chef de cuisine',
        meta: 'Laval, Extra, 26,75 $ par heure',
        people: [
            { name: 'Rosalie Fortin', email: 'rosalie@exemple.ca', cv: false },
        ],
    },
];

export const DEMO_PROFILES = [
    {
        id: 'p1',
        name: 'Alexis Gagnon',
        headline: 'Chef de partie, cuisine du marché',
        city: 'Montréal',
        rate: '24,50 $',
        availability: 'Temps plein',
        periods: ['Semaine', 'Fin de semaine'],
        years: 13,
    },
    {
        id: 'p2',
        name: 'Noémie Roy',
        headline: 'Barista et service du matin',
        city: 'Québec',
        rate: '21,00 $',
        availability: 'Temps partiel',
        periods: ['Semaine'],
        years: 5,
    },
    {
        id: 'p3',
        name: 'Hugo Lemieux',
        headline: 'Barman, cocktails et vins nature',
        city: 'Laval',
        rate: '28,00 $',
        availability: 'Temps plein',
        periods: ['Fin de semaine'],
        years: 9,
    },
];

export const DEMO_PRODUCTS = [
    {
        name: 'Huile d olive',
        qty: 0,
        buy: '42,08 $',
        sell: '72,80 $',
        state: 'out',
    },
    {
        name: 'Pommes de terre',
        qty: 115,
        buy: '21,65 $',
        sell: '36,81 $',
        state: 'ok',
    },
    {
        name: 'Boeuf AAA',
        qty: 26,
        buy: '38,20 $',
        sell: '64,70 $',
        state: 'ok',
    },
    {
        name: 'Beurre doux',
        qty: 4,
        buy: '8,79 $',
        sell: '15,14 $',
        state: 'low',
    },
    {
        name: 'Fromage affiné',
        qty: 60,
        buy: '29,88 $',
        sell: '48,11 $',
        state: 'ok',
    },
] as const;
