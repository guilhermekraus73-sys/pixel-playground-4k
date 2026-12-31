// GelaCar page content: media and copy imported from the reference product page.
import g1 from "@/assets/gelacar-galeria-1.webp.asset.json";
import g2 from "@/assets/gelacar-galeria-2.webp.asset.json";
import g3 from "@/assets/gelacar-galeria-3.webp.asset.json";
import g4 from "@/assets/gelacar-galeria-4.webp.asset.json";
import g5 from "@/assets/gelacar-galeria-5.webp.asset.json";
import g6 from "@/assets/gelacar-galeria-6.webp.asset.json";
import g7 from "@/assets/gelacar-galeria-7.webp.asset.json";
import resenha from "@/assets/gelacar-resenha.webp.asset.json";
import amigos from "@/assets/gelacar-amigos.webp.asset.json";
import demo from "@/assets/gelacar-demo.mp4.asset.json";
import capa from "@/assets/gelacar-video-capa.webp.asset.json";
import rogerio from "@/assets/gelacar-cliente-rogerio.webp.asset.json";
import marcelo from "@/assets/gelacar-cliente-marcelo.webp.asset.json";
import lucas from "@/assets/gelacar-cliente-lucas.webp.asset.json";
import moacir from "@/assets/gelacar-cliente-moacir.webp.asset.json";

export const gelacarName = "GelaCar – Cooler dos Apaixonados por Carros & Churrasco";
export const gelacarPhotos = [
  { src: g1.url, alt: "GelaCar preto em formato de picape, aberto com bebidas no gelo à beira da piscina" },
  { src: g2.url, alt: "Como montar o seu GelaCar: tipo, marca, modelo, ano e placa com seu nome" },
  { src: g3.url, alt: "GelaCar branco com até 45 litros de bebidas geladas" },
  { src: g4.url, alt: "GelaCar com alça telescópica e material resistente" },
  { src: g5.url, alt: "Dimensões do GelaCar e o que vem na caixa" },
  { src: g6.url, alt: "Três GelaCar personalizados na praia" },
  { src: g7.url, alt: "Modelos de GelaCar: RAM, S10, Hilux, Civic, Saveiro, BMW, Gol e BYD" },
] as const;
export const gelacarThumb = g1.url;
export const gelacarStory = { resenha: resenha.url, amigos: amigos.url, demo: demo.url, demoPoster: capa.url };

export const gelacarSides = ["Frente", "Traseira"] as const;
export const gelacarTypes = ["Picape", "SUV", "Sedã", "Hatch", "Esportivo / Coupé", "Conversível"] as const;

export const gelacarSpecs = [
  ["Capacidade", "45 Litros"],
  ["Armazenamento", "Até 60 latas"],
  ["Conservação térmica", "Até 12 horas"],
  ["Material", "Estrutura rígida e resistente"],
  ["Dimensões", "65 × 40 × 38 cm"],
  ["Personalização", "Seu carro + seu nome na placa"],
  ["Ideal para", "Churrasco, garagem e área gourmet"],
] as const;

// Reviews published on the reference store; shown with their source.
export const gelacarReviewSource = "Avaliações publicadas na loja Forte Prime.";
export const gelacarReviews = [
  { name: "Rogerio Rodrigues", photo: rogerio.url, text: "Rapaz ficou top demais kkkk achei que ia ser menor pelas foto mas o trem é grande mesmo." },
  { name: "Marcelo Martins", photo: marcelo.url, text: "Ficou massa demais vei kkkkk pessoalmente é mais bonito ainda." },
  { name: "Lucas Ferreira", photo: lucas.url, text: "Mano ficou muito daora kkkkk a Saveiro ficou igualzinha, até os detalhe os cara fizeram." },
  { name: "Moacir Pereira", photo: moacir.url, text: "Chegou certinho aqui, gostei demais. A Hilux ficou muito parecida." },
] as const;

export const gelacarCompare = ["Qualidade", "Personalização", "Entrega", "Segurança", "Suporte"] as const;

export const gelacarFaq = [
  ["Qual o prazo de entrega dos pedidos?", "A entrega leva de 3 a 7 dias úteis. Sábados, domingos e feriados não entram na contagem."],
  ["Vocês entregam em todo o Brasil?", "Sim, enviamos para todo o Brasil."],
  ["Como acompanho meu pedido?", "Depois do envio, você recebe o código de rastreio no e-mail informado na compra."],
  ["Quais formas de pagamento são aceitas?", "O pagamento é feito por Pix, com 5% de desconto."],
  ["Como funciona a personalização?", "Você escolhe o lado, o tipo, a marca, o modelo, o ano e a cor do carro, e o nome que vai na placa."],
] as const;
