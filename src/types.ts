export interface User {
  id: number;
  username: string;
  xp: number;
  level: string;
}

export interface Post {
  id: number;
  user_id: number;
  username: string;
  image_url: string;
  caption: string;
  likes: number;
  created_at: string;
}

export interface AstroEvent {
  id: number;
  title: string;
  date: string;
  type: string;
  visibility: string;
}

export interface TelescopeRecommendation {
  modelName: string;
  type: string;
  why: string;
  pros: string[];
  cons: string[];
  whatToSee: string;
}

export interface Star {
  id: number;
  ra: number; // Right Ascension (0-360)
  dec: number; // Declination (-90 to 90)
  mag: number; // Magnitude
  color: string;
  name?: string;
}

export interface Constellation {
  id: string;
  name: string;
  stars: number[]; // IDs of stars to connect
}

export interface DeepSkyObject {
  id: string;
  name: string;
  type: 'Buraco Negro' | 'Nebulosa' | 'Galáxia';
  ra: number;
  dec: number;
  description: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
}

export type View = 'map' | 'events' | 'academy' | 'social' | 'ai' | 'telescope' | 'home';
