export type GameStatus = "available" | "unavailable" | "coming-soon";

export type GameTag = "popular" | "new" | "fish-games" | "slots";

export interface Game {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  tags: GameTag[];
  featured?: boolean;
  status: GameStatus;
}

export const games: Game[] = [
  {
    id: "gamevault",
    name: "GameVault 999",
    slug: "gamevault",
    image: "/images/games/game-vault-999.webp",
    description:
      "Play GameVault 999 online – a top social casino packed with popular slots,and smooth cross-device play. Create your free GameVault 999 account and start winning today.",
    tags: ["popular", "fish-games", "slots"],
    featured: true,
    status: "available",
  },
  {
    id: "juwa",
    name: "Juwa 777",
    slug: "juwa",
    image: "/images/games/juwa-777.webp",
    description:
      "Juwa 777 slot game with 777 casino themes and smooth Android gameplay",
    tags: ["popular", "fish-games", "slots"],
    status: "available",
  },
  {
    id: "juwa2",
    name: "Juwa 2.0",
    slug: "juwa2",
    image: "/images/games/juwa-2-0.webp",
    description:
      "Experience Juwa 2.0 – the upgraded sequel with refreshed visuals, more game rooms, smoother performance, and the latest slots & fish table games. Download Juwa 2.0 and play now.",
    tags: ["new", "fish-games", "slots"],
    status: "available",
  },
  {
    id: "firekirin",
    name: "Fire Kirin",
    slug: "firekirin",
    image: "/images/games/fire-kirin.webp",
    description:
      "Play Fire Kirin online – the action-packed game. Join thousands of players on Fire Kirin today.",
    tags: ["popular", "fish-games"],
    status: "available",
  },
  {
    id: "orionstars",
    name: "Orion Stars",
    slug: "orionstars",
    image: "/images/games/orion-stars.webp",
    description:
      "Explore Orion Stars, a space-themed social casino filled with a constellation of popular arcade games, and slots. Create your free Orion Stars account and start playing.",
    tags: ["popular", "fish-games", "slots"],
    status: "available",
  },
  {
    id: "milkyway",
    name: "Milky Way",
    slug: "milkyway",
    image: "/images/games/milky-way-777.webp",
    description:
      "Discover Milky Way 777 – a cosmic gaming platform with a galaxy of casual game rooms and slots. Create your Milky Way account and explore the universe of fun.",
    tags: ["new", "slots", "fish-games"],
    status: "available",
  },
  {
    id: "lasvegassweeps",
    name: "Las Vegas Sweeps",
    slug: "lasvegassweeps",
    image: "/images/games/las-vegas-sweeps.webp",
    description:
      "Experience Las Vegas Sweeps – a Vegas-style social casino with a modern lobby, quick game access, popular slots games. Join and play Las Vegas Sweeps today.",
    tags: ["popular", "slots", "fish-games"],
    status: "available",
  },
  {
    id: "cashfrenzy",
    name: "Cash Frenzy",
    slug: "cashfrenzy",
    image: "/images/games/cash-frenzy.webp",
    description:
      "Dive into Cash Frenzy – a high-energy arcade and frenzy games platform filled with thrilling rewards, fast rounds, and exciting gameplay. Create your free Cash Frenzy account now.",
    tags: ["new", "fish-games"],
    status: "available",
  },
];

export interface GameCategory {
  id: "all" | GameTag;
  label: string;
}

export const gameCategories: GameCategory[] = [
  { id: "all", label: "All Games" },
  { id: "popular", label: "Popular" },
  { id: "new", label: "New" },
  { id: "fish-games", label: "Fish Games" },
  { id: "slots", label: "Slots" },
];

export const featuredGame: Game =
  games.find((g) => g.featured) ?? games[0];