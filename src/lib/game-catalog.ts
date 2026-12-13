import bundle from "@/assets/game-4_2.webp.asset.json";
import opening from "@/assets/game-4K_Wireless_Gaming_Bundle.webp.asset.json";
import includedControllers from "@/assets/game-contorls_2_1.png.asset.json";
import includedMemory from "@/assets/game-8GB-SD-card_3.png.asset.json";
import screens from "@/assets/game-2_2.webp.asset.json";
import consolePhoto from "@/assets/game-console.webp.asset.json";
import players from "@/assets/game-console14.webp.asset.json";
import review1 from "@/assets/game-Screenshot_2025-09-14_at_10.34.20_AM_3.webp.asset.json";
import review2 from "@/assets/game-A3294544653fa432cb9c0c57761515d31e_jpg_4.webp.asset.json";
import review3 from "@/assets/game-A4ea75c395fdf4887a163d13f1a300e8cE_jpg_4.webp.asset.json";
import story1 from "@/assets/game-Ig-storie-1.webp.asset.json";
import story2 from "@/assets/game-Ig-storie-2.webp.asset.json";
import story3 from "@/assets/game-Ig-storie-3.webp.asset.json";
import story4 from "@/assets/game-Ig-storie-4.webp.asset.json";
import story5 from "@/assets/game-Ig-storie-6.webp.asset.json";
import demo from "@/assets/gamestation-demo.mp4.asset.json";
import demoPoster from "@/assets/game-gifsample11-ezgif.com-optimize_1.gif.asset.json";

export const gamePhotos = [
  { src: opening.url, alt: "Imagen promocional de referencia de Orzyum: GameStation Pro con dos controles y caja" },
  { src: bundle.url, alt: "GameStation Pro con dos controles, receptor y cables" },
  { src: screens.url, alt: "GameStation Pro conectada a diferentes pantallas" },
  { src: consolePhoto.url, alt: "Experiencia de juego en televisión, monitor y proyector" },
  { src: players.url, alt: "Dos jugadores disfrutando de GameStation Pro" },
] as const;
export const gameStories = [story1.url, story2.url, story3.url, story4.url, story5.url];
export const gameDemo = { src: demo.url, poster: demoPoster.url };
export const gameIncludedImages = { controllers: includedControllers.url, memory: includedMemory.url };
export const gameReviews = [
  { name: "Cristian G.", title: "Una compra que vale la pena", text: "Con el Gamestick puedo tener más de 20,000 juegos por una fracción del precio. ¡Es la mejor compra que hice este año!", image: review1.url },
  { name: "Miguel R.", title: "Nostalgia instantánea", text: "Cuando lo conecté y vi los juegos de mi infancia, no lo podía creer. Todo funciona sin complicaciones, en segundos ya estaba jugando con mis hijos.", image: review2.url },
  { name: "Luis F.", title: "Diversión en familia", text: "Pensé que sería complicado, pero fue conectar y jugar. Los 2 controles nos vienen perfectos para jugar en pareja.", image: review3.url },
];
