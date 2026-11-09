import games_sonic from "@/assets/game-sonic.jpg.asset.json";
import games_crash from "@/assets/game-crash.png.asset.json";
import games_mortal_kombat from "@/assets/game-mortal-kombat.png.asset.json";
import games_mario from "@/assets/game-mario.png.asset.json";
import games_top_gear from "@/assets/game-top-gear.png.asset.json";
import games_vice_city from "@/assets/game-vice-city.png.asset.json";
import games_driver from "@/assets/game-driver.jpg.asset.json";
import games_street_fighter from "@/assets/game-street-fighter.png.asset.json";
import games_tony_hawk from "@/assets/game-tony-hawk.png.asset.json";
import consoles_ps1 from "@/assets/console-ps1.jpg.asset.json";
import consoles_n64 from "@/assets/console-n64.jpg.asset.json";
import consoles_neo_geo from "@/assets/console-neo-geo.jpg.asset.json";
import consoles_game_boy from "@/assets/console-game-boy.jpg.asset.json";
import consoles_psp from "@/assets/console-psp.jpg.asset.json";
import consoles_dreamcast from "@/assets/console-dreamcast.jpg.asset.json";
import consoles_master_system from "@/assets/console-master-system-photo.jpg.asset.json";
import consoles_mega_drive from "@/assets/console-mega-drive-photo.jpg.asset.json";
import consoles_super_nintendo from "@/assets/console-super-nintendo.jpg.asset.json";
import consoles_arcade from "@/assets/console-arcade.jpg.asset.json";

export const retroGames = [
  { name: "Sonic the Hedgehog", src: games_sonic.url },
  { name: "Crash Bandicoot", src: games_crash.url },
  { name: "Mortal Kombat", src: games_mortal_kombat.url },
  { name: "Super Mario All-Stars", src: games_mario.url },
  { name: "Top Gear", src: games_top_gear.url },
  { name: "GTA Vice City", src: games_vice_city.url },
  { name: "Driver", src: games_driver.url },
  { name: "Street Fighter II", src: games_street_fighter.url },
  { name: "Tony Hawk Pro Skater", src: games_tony_hawk.url },
] as const;

export const retroConsoles = [
  { name: "PS1", src: consoles_ps1.url },
  { name: "N64", src: consoles_n64.url },
  { name: "Neo Geo", src: consoles_neo_geo.url },
  { name: "Game Boy", src: consoles_game_boy.url },
  { name: "PSP", src: consoles_psp.url },
  { name: "Dreamcast", src: consoles_dreamcast.url },
  { name: "Master System", src: consoles_master_system.url },
  { name: "Mega Drive", src: consoles_mega_drive.url },
  { name: "Super Nintendo", src: consoles_super_nintendo.url },
  { name: "Arcade", src: consoles_arcade.url },
] as const;
