// MEDIEN: Alle Bilder liegen auf https://fotos.davidreumann.com/… und alle Videos auf
// https://videos.davidreumann.com/… (Cloudflare R2). Dateinamen kleingeschrieben, ohne Leerzeichen.
// Ausnahme: Die Poserboi-Musikvideos („blaue stunde v11“, „intoxicated“) laufen bewusst über YouTube.

export const ASSETS = {
  // Brand Logo (Unified)
  mainLogo: "https://fotos.davidreumann.com/ASSETS/davidreumanntypo.png",
  mobileMainLogo: "https://fotos.davidreumann.com/ASSETS/davidreumanntypo.png",

  // Hero Collage (New)
  heroCollage: "https://fotos.davidreumann.com/ASSETS/devicestransparent.png",
  heroCollageBackground: "https://fotos.davidreumann.com/ASSETS/devicesscreen_12fps.webp",
  // Mobil (eigenes, kompakteres Arrangement – Desktop bleibt unberührt)
  heroCollageMobile: "https://fotos.davidreumann.com/ASSETS/devicesmobile.png",
  heroCollageBackgroundMobile: "https://fotos.davidreumann.com/ASSETS/devicesmobilescreen_12fps.webp",

  // TV Device (New)
  tvDevice: "https://fotos.davidreumann.com/ASSETS/cutouttv.webp",
  

  // Play Icon
  playIcon: "https://fotos.davidreumann.com/ASSETS/iconshowreel.gif",

  // Bouncing Logo
  bouncingLogo: "https://fotos.davidreumann.com/ASSETS/icondvd.png",

  // Portrait (Updated link)
  portraitPhoto: "https://fotos.davidreumann.com/ASSETS/portraitnew.jpg", // Foto ohne Rahmen
  portraitPaper: "https://fotos.davidreumann.com/ASSETS/portraitpaperbg.jpg", // Papierrahmen dahinter

  // Software Skills
  softwareSkills: "https://fotos.davidreumann.com/ASSETS/softwareskills.png",
};

// Video/Image Overlay Configuration
// Values are percentages relative to the collage image dimensions (2090x1478).
export const HERO_VIDEOS = [
    {
        id: 'mp3',
        top: 23.5,
        left: 4.1,
        width: 13.8,
        height: 13,
        rotate: 0
    },
    {
        id: 'flip-phone',
        top: 55.0,
        left: 4.0,
        width: 22.1,
        height: 20.9,
        rotate: -45
    },
    {
        id: 'tv',
        top: 60.0,
        left: 39.0,
        width: 23.3,
        height: 22.0,
        rotate: 0,
        videoUrl: 'https://videos.davidreumann.com/HerovideoNiceCheckIn.mp4'
    },
    {
        id: 'camcorder',
        top: 29.0,
        left: 77.0,
        width: 12.7,
        height: 12,
        rotate: 3
    },
    {
        id: 'digicam',
        top: 51.0,
        left: 75.0,
        width: 20.7,
        height: 19.5,
        rotate: -3,
        videoUrl: 'https://videos.davidreumann.com/KeshiaSocialMedia1.mp4'
    }
];

export const RECENT_PROJECT = {
  title: "Auf den letzten Blick",
  subtitle: "Filmprojekt",
  year: "2026",
  poster: "https://fotos.davidreumann.com/THUMBNAILS/posteraufdenletztenblick-web.jpg",
  thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/AUFDENLETZTENBLICK.jpg",
  trailerYoutubeId: "j7vRw1Yf84s",
  trailerVideoUrl: "https://videos.davidreumann.com/TrailerAufdenletztenBlick.mp4",
  fullMovieUrl: "https://youtu.be/PgNlDv_ZEk4",
  description: "a passion projekt of mine, filmed over the course of the year 2026 with zero budget.\nWe wanted to show that passion, creativity and time is all it takes to shoot a memorable film.\nThe film is heavy on cliches and inspired by the 2000s highschool movies.",
  behindTheScenesText: "",
  // Behind the Scenes & Movie Stills (je eine Datei statt vieler Einzelbilder)
  btsPhotos: "https://videos.davidreumann.com/bts_fotos_aufdenletztenblick.webp",       // 3:4, animiert
  btsVideo: "https://videos.davidreumann.com/broll_moviewebsite.mp4",                          // 3:4, B-Roll
  premierePhotos: "https://videos.davidreumann.com/premiere_aufdenletztenblick.webp", // 3:2, animiert
  movieStills: "https://videos.davidreumann.com/moviestills_aufdenletztenblick.webp"     // 16:9, animiert
};

export const PROJECTS = [
  {
    id: 14,
    title: "rare humans shoe campaign",
    subtitle: "launch campaign",
    artist: "rare humans",
    year: "2026",
    videoUrl: "https://videos.davidreumann.com/ToxicMusicvideoPoserboi.mp4",
    thumbnail: "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-01.jpg",
    images: [
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-01.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-02.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-03.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-04.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-05.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-06.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-07.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-08.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-09.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-10.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-11.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-12.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-13.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-14.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-15.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-16.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-17.jpg",
      "https://fotos.davidreumann.com/rarehumansshoecampaign/rarehumansshoecampaign-18.jpg"
    ],
    videoAssets: [
      { videoUrl: "https://videos.davidreumann.com/RareHumansEInbruch.mp4", title: "cctv einbruch" },
      { videoUrl: "https://videos.davidreumann.com/RareHumansAkrobatik.mp4", title: "akrobatik im hotel" },
      { videoUrl: "https://videos.davidreumann.com/RareHumansPoker.mp4", title: "poker game" }
    ],
    description: "a shoe launch campaign consisting of photo and video work for the fashion brand \"rare humans\", shot in vienna"
  },
  {
    id: 12,
    title: "TOXIC",
    subtitle: "music video",
    artist: "poserboi",
    year: "2026",
    videoUrl: "https://videos.davidreumann.com/ToxicMusicvideoPoserboi.mp4",
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/TOXIC3.jpg",
    description: "A pop punk music video filmed at the Ducks footballstadium in Salzburg"
  },
  {
    id: 9,
    title: "PepeCultureClub",
    subtitle: "event",
    artist: "RS-Events",
    year: "2026",
    videoUrl: "https://videos.davidreumann.com/PepeCultureClubAftermovie.mp4",
    thumbnail: "https://fotos.davidreumann.com/pepecultureclub/pepecultureclub-01.jpg",
    images: Array.from({ length: 21 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return `https://fotos.davidreumann.com/pepecultureclub/pepecultureclub-${num}.jpg`;
    }),
    description: "eventphotography and aftermovie at PepeCultureClub Salzburg."
  },
  {
    id: 10,
    title: "WILLST DU DAS",
    subtitle: "promo reels",
    artist: "Keshia",
    year: "2026",
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/KeshiaTHUMBNAIL.jpg",
    reels: [
      "https://videos.davidreumann.com/KeshiaSocialMedia1.mp4",
      "https://videos.davidreumann.com/KeshiaSocialMedia2.mp4",
      "https://videos.davidreumann.com/KeshiaSocialMedia3.mp4"
    ],
    description: "social media promotion reels for Keshias new song \"Willst du das?\""
  },
  {
    id: 15,
    title: "Korbinianswallfahrt",
    subtitle: "social media reels",
    artist: "Erzdiözese München/Freising",
    year: "2026",
    reels: [
      "https://videos.davidreumann.com/korbiniansfest1.mp4",
      "https://videos.davidreumann.com/korbiniansfest2.mp4",
      "https://videos.davidreumann.com/korbiniansfest3.mp4"
    ],
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/KORBINIANSWALLFAHRT.jpg",
    description: "social media reels for the \"Korbinianswallfahrt\", an event in Freising."
  },
  {
    id: 2,
    title: "jugendkongress",
    subtitle: "event",
    artist: "doyobe",
    year: "2025",
    videoUrl: "https://videos.davidreumann.com/Jugendkongress2025.mp4",
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/JUGENDKONGRESS.jpg",
    description: "an event by Doyobe"
  },
  {
    id: 11,
    title: "Gasthof Sonnenheim",
    subtitle: "highlight photos/video",
    artist: "Gasthof Sonnenheim",
    year: "2026",
    videoUrl: "https://videos.davidreumann.com/GasthofSonnenheimFilm.mp4",
    thumbnail: "https://fotos.davidreumann.com/gasthofsonnenheim/gasthofsonnenheim-01.jpg",
    images: Array.from({ length: 30 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return `https://fotos.davidreumann.com/gasthofsonnenheim/gasthofsonnenheim-${num}.jpg`;
    }),
    description: "Photos and videos for Gasthof Sonnenheim"
  },
  {
    id: 7,
    title: "NiceCheckIn",
    subtitle: "Herovideo",
    artist: "NiceCheckIn",
    year: "2025",
    videoUrl: "https://videos.davidreumann.com/HerovideoNiceCheckIn.mp4",
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/NICECHECKIN.jpg",
    description: "3D hero video for NiceCheckIn, made with Blender and Unreal Engine"
  },
  {
    id: 8,
    title: "Dotan Elbphilharmonie",
    subtitle: "Reel Aftermovie",
    artist: "Dotan",
    year: "2025",
    videoUrl: "https://videos.davidreumann.com/DotanElbphilharmonie.mp4",
    portrait: true, // Hochformat (9:16) – gleiche Größe wie die Reels bei Keshia
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/DOTAN2.jpg",
    description: "Reel Aftermovie for Dotan at Elbphilharmonie"
  },
  {
    id: 4,
    title: "blaue stunde v11",
    subtitle: "music video",
    artist: "poserboi",
    year: "2025",
    youtubeId: "GOci9mKWWYU",
    thumbnail: "https://img.youtube.com/vi/GOci9mKWWYU/hqdefault.jpg",
    description: "an artistic music video, where the camera movements are inspired by documentary filmmaking."
  },
  {
    id: 3,
    title: "Melancholiewerke",
    subtitle: "photoshooting",
    artist: "melancholiewerke",
    year: "2025",
    videoUrl: "",
    thumbnail: "https://fotos.davidreumann.com/melancholiewerke/melancholiewerke-01.jpg",
    images: Array.from({ length: 7 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return `https://fotos.davidreumann.com/melancholiewerke/melancholiewerke-${num}.jpg`;
    }),
    description: "photo session for the music studio Melancholiewerke in Munich"
  },
  {
    id: 1,
    title: "intoxicated",
    subtitle: "music video",
    artist: "poserboi",
    year: "2026",
    youtubeId: "1rLgmZB91IA",
    thumbnail: "https://img.youtube.com/vi/1rLgmZB91IA/hqdefault.jpg",
    description: "an almost black and white music video shot mostly on wide lenses to create an unapologetic and raw vibe."
  },
  {
    id: 5,
    title: "Dance and Drive",
    subtitle: "event",
    artist: "doyobe",
    year: "2025",
    videoUrl: "https://videos.davidreumann.com/DanceAndDriveDoyobe.mp4",
    thumbnail: "https://fotos.davidreumann.com/THUMBNAILS/DANCEANDDRIVE.jpg",
    description: "a dance focused event by Doyobe in corperation with Hans-Peter-Porsche Traumwerk."
  }
];