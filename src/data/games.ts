export type GameStatus = "available" | "unavailable" | "coming-soon";

export type GameTag =
  | "popular"
  | "new"
  | "arcade"
  | "fish"
  | "multiplayer";

export interface Game {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  category: string;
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
      "A vault-style platform packed with popular titles and smooth cross-device play.",
    category: "Gaming Platform",
    tags: ["popular", "multiplayer"],
    featured: true,
    status: "available",
  },
  {
    id: "juwa",
    name: "Juwa 777",
    slug: "juwa",
    image: "/images/games/juwa-777.webp",
    description:
      "A flagship gaming platform featuring a colorful collection of arcade-style game rooms.",
    category: "Gaming Platform",
    tags: ["popular", "arcade"],
    status: "available",
  },
  {
    id: "juwa2",
    name: "Juwa 2.0",
    slug: "juwa2",
    image: "/images/games/juwa-2-0.webp",
    description:
      "The sequel experience to Juwa with refreshed visuals and more game rooms to explore.",
    category: "Gaming Platform",
    tags: ["new", "arcade"],
    status: "available",
  },
  {
    id: "firekirin",
    name: "Fire Kirin",
    slug: "firekirin",
    image: "/images/games/fire-kirin.webp",
    description:
      "An action-packed fish game series famous for its fiery kirin bosses and fast rounds.",
    category: "Fish Games",
    tags: ["popular", "fish"],
    status: "unavailable",
  },
  {
    id: "orionstars",
    name: "Orion Stars",
    slug: "orionstars",
    image: "/images/games/orion-stars.webp",
    description:
      "A space-themed platform with a constellation of arcade and fish game favorites.",
    category: "Gaming Platform",
    tags: ["popular", "arcade"],
    status: "unavailable",
  },
  {
    id: "milkyway",
    name: "Milky Way",
    slug: "milkyway",
    image: "/images/games/milky-way-777.webp",
    description:
      "A cosmic gaming platform with a whole galaxy of casual game rooms.",
    category: "Gaming Platform",
    tags: ["new"],
    status: "unavailable",
  },
  {
    id: "lasvegassweeps",
    name: "Las Vegas Sweeps",
    slug: "lasvegassweeps",
    image: "/images/games/las-vegas-sweeps.webp",
    description:
      "A Vegas-style gaming platform with a modern lobby and quick game access.",
    category: "Gaming Platform",
    tags: ["popular", "arcade"],
    status: "unavailable",
  },
  {
    id: "cashfrenzy",
    name: "Cash Frenzy",
    slug: "cashfrenzy",
    image: "/images/games/cash-frenzy.webp",
    description:
      "A high-energy arcade and frenzy games platform with thrilling rewards.",
    category: "Arcade",
    tags: ["new", "arcade"],
    status: "unavailable",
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
];

export const featuredGame: Game =
  games.find((g) => g.featured) ?? games[0];
