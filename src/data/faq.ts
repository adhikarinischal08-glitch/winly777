import { games } from "@/data/games";

export interface FaqItem {
  question: string;
  /** Inline Markdown links are allowed; they are stripped for schema. */
  answer: string;
}

const list = (names: string[]) =>
  names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names.join("");

const available = list(games.filter((g) => g.status === "available").map((g) => g.name));

// Each answer has to make sense on its own: search and AI engines quote them without the page.
export const faqItems: FaqItem[] = [
  {
    question: "What is WINLY777?",
    answer:
      "WINLY777 is a gaming platform where one account gives you access to several social sweepstakes game platforms, including fish table games and slots.",
  },
  {
    question: "What games are available on WINLY777?",
    answer: `WINLY777 currently offers ${available}. See the [Games section](#games) for the full list.`,
  },
  {
    question: "How do I create a WINLY777 account?",
    answer:
      "Register at [app.winly777.com/register](https://app.winly777.com/register?p=DIST-NAPTX3) with your own accurate details, then choose a game in your lobby and create your game account. [How It Works](#how-it-works) shows each step.",
  },
  {
    question: "How do I log in and play?",
    answer:
      "Sign in to your WINLY777 account at [app.winly777.com/login](https://app.winly777.com/login), then open your game and use the game username and password you were given. Your WINLY777 password and game passwords are separate.",
  },
  {
    question: "Is there a WINLY777 app for Android or iOS?",
    answer:
      "Not yet. WINLY777 apps for Android and iOS are coming soon. Until then you can use your account in a web browser.",
  },
  {
    question: "Who can play?",
    answer:
      "Only adults of legal age, and only where these games are legal. Several US states have banned online sweepstakes casinos, so check the rules where you live. In the US, free and confidential gambling help is available at 1-800-GAMBLER.",
  },
];
