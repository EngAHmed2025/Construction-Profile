export type ProjectMapLocation = {
  id: string;
  number: number;
  title: string;
  compactTitle?: string;
  coordinates: { lat: number; lng: number };
  mapsUrl: string;
  projectId?: string;
};

// Coordinates are copied only from the Google Maps URLs/pages supplied by the user.
// Entries retain their requested order; links without exposed coordinates are omitted.
export const suppliedMapLocations: ProjectMapLocation[] = [
  {
    id: 'red-sea-project-map',
    number: 1,
    title: 'مشروع البحر الأحمر',
    compactTitle: 'البحر الأحمر',
    coordinates: { lat: 21.8389278, lng: 39.0255165 },
    mapsUrl: 'https://maps.app.goo.gl/nwGUUSxQeaoMsnTS7?g_st=iw',
    projectId: 'red-sea-village-alma',
  },
  {
    id: 'mousa-view-phase-three-map',
    number: 3,
    title: 'الموسى فيو – المرحلة الثالثة',
    compactTitle: 'الموسى فيو 3',
    coordinates: { lat: 21.8344671, lng: 39.1652623 },
    mapsUrl: 'https://maps.app.goo.gl/rbLGuWfQvNkgA68UA?g_st=iw',
    projectId: 'almousa-view',
  },
  {
    id: 'hamlan-project-map',
    number: 6,
    title: 'مشروع الهملان',
    compactTitle: 'الهملان',
    coordinates: { lat: 21.5094986, lng: 39.2144235 },
    mapsUrl: 'https://maps.app.goo.gl/8QjUQVc819Z5Qnjh6?g_st=iw',
    projectId: 'hamlan-674',
  },
  {
    id: 'wedad-project-map',
    number: 9,
    title: 'مشروع الوداد',
    compactTitle: 'الوداد',
    coordinates: { lat: 21.6080944, lng: 39.1925377 },
    mapsUrl: 'https://maps.app.goo.gl/SPdDGhEKEvZADRHk7?g_st=iw',
    projectId: 'alwedad-almarwah',
  },
  {
    id: 'ghazawi-project-map',
    number: 10,
    title: 'مشروع الغزاوي',
    compactTitle: 'الغزاوي',
    coordinates: { lat: 21.76046371459961, lng: 39.10470199584961 },
    mapsUrl: 'https://maps.google.com/maps?q=21.76046371459961%2C39.10470199584961&z=17&hl=en',
  },
];
