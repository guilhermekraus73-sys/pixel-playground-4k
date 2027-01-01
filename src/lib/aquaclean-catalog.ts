import photo1 from "@/assets/aquaclean-photo-1.webp.asset.json";
import photo2 from "@/assets/aquaclean-photo-2.webp.asset.json";
import photo3 from "@/assets/aquaclean-photo-3.webp.asset.json";
import photo4 from "@/assets/aquaclean-photo-4.webp.asset.json";
import photo5 from "@/assets/aquaclean-photo-5.webp.asset.json";
import photo6 from "@/assets/aquaclean-photo-6.webp.asset.json";
import photo7 from "@/assets/aquaclean-photo-7.webp.asset.json";
import photo8 from "@/assets/aquaclean-photo-8.webp.asset.json";
import photo9 from "@/assets/aquaclean-photo-9.png.asset.json";
import photo10 from "@/assets/aquaclean-photo-10.png.asset.json";
import photo11 from "@/assets/aquaclean-photo-11.png.asset.json";
import demo from "@/assets/aquaclean-demo.mp4.asset.json";
import rafael from "@/assets/aquaclean-cliente-rafael.webp.asset.json";
import juliano from "@/assets/aquaclean-cliente-juliano.webp.asset.json";
import marcelo from "@/assets/aquaclean-cliente-marcelo.webp.asset.json";
import camila from "@/assets/aquaclean-cliente-camila.webp.asset.json";

export const aquacleanPhotos = [photo1.url, photo2.url, photo3.url, photo4.url, photo5.url, photo6.url, photo7.url, photo8.url];
export const aquacleanVideo = demo.url;
export const aquacleanStory = [
  { title: "Sua Piscina Limpa com Muito Mais Praticidade e Eficiência!", text: "Mais tempo curtindo a piscina, menos complicação na hora de limpar! Com o AquaClean™, você remove folhas e resíduos do fundo da piscina com a praticidade de um aspirador portátil e sem fio. Sua bateria oferece até 1 hora de autonomia, permitindo que você conduza a limpeza com liberdade, sem fios atrapalhando seus movimentos.", image: photo9.url },
  { title: "Escova e Aspiração para Cuidar da Sua Piscina!", text: "O AquaClean™ combina escovação e aspiração para ajudar a soltar e recolher a sujeira do fundo. Os resíduos ficam reunidos no reservatório transparente, permitindo acompanhar o acúmulo durante o uso. Você conduz o aspirador, e ele recolhe a sujeira pelo caminho. Mais praticidade para manter sua piscina pronta para os momentos de lazer!", image: photo10.url },
  { title: "Mais Alcance, Mais Facilidade na Limpeza!", text: "Com cabo extensor de até 2 metros, o AquaClean™ chega a até 3 metros de comprimento total, facilitando o alcance durante a limpeza. O botão de ligar torna o acionamento simples, enquanto a construção à prova d’água permite o uso na piscina. Tudo em um design branco e azul, com a praticidade que sua rotina merece.", image: photo11.url },
];
// The reference's table says 4.5 m, while its description says 3 m. Do not resolve that conflict by inventing a specification.
export const aquacleanSpecs = [
  ["Categoria", "Aspirador portátil de piscinas"], ["Potência do motor", "50 W — Bivolt: 110V/127V e 220V"],
  ["Alimentação", "Bateria interna recarregável"], ["Autonomia", "Até 1 hora*"], ["Tempo de recarga", "Aproximadamente 2 horas*"],
  ["Sistema de limpeza", "Escova articulada com aspiração"], ["Reservatório", "Transparente, com filtro removível"],
  ["Indicador de bateria", "3 níveis luminosos"], ["Carregador", "Cabo de 1,5 metro"],
];
export const aquacleanReviews: { name: string; text: string; image?: string }[] = [
  { name: "Rafael Silva", text: "Usei pra tirar as folhas do fundo e achei bem prático tem que ir passando com calma mas o bom é não ter fio atrapalhando", image: rafael.url },
  { name: "Juliano Capricho", text: "A minha piscina é dessas redondas e deu pra usar tranquilo o cabo ajudou bastante pra alcançar o fundo fiquei do lado de fora e fui passando aos poucos", image: juliano.url },
  { name: "Marcelo Tavares", text: "Passei numa parte que parecia limpa e ainda juntou essas folhas aí gostei do reservatório transparente porque dá pra ver a sujeira que vai entrando", image: marcelo.url },
  { name: "Camila Antunes", text: "Abri a caixa e fui conferir as peças veio o aspirador a bateria e o cabo gostei dessa cor branca com azul agora falta testar na piscina", image: camila.url },
  { name: "Elizete leite caldeira teixeira", text: "Eu, infelizmente o comprei no dia 26 de novembro e até hoje não recebi o meu que seria presente de Natal para meu esposo." },
  { name: "Bárbara", text: "Comprei dia 23/11 e até hoje não chegou mandei e-mail reclamando e falaram que iam mandar mas até a presente data não recebi não é um sit..." },
  { name: "Darci Pereira dos Santos", text: "Comprei dia 03 hoje dia 16 e não recebi ainda" },
  { name: "Gabriel Moura", text: "Anúncio fiel aos produtos e ótimo atendimento da loja, muito legal!" },
  { name: "Lionel D’Ávila", text: "Ótimo, com certeza vale muito a pena pelo preço não vai se arrepender, perfeita qualidade.. Muito bacana" },
  { name: "Eriton Jesus", text: "Valeu!" },
];
export const aquacleanFaq = [
  ["Como o AquaClean funciona?", "Você conduz o aspirador manualmente pelo fundo da piscina. Ele combina escovação e aspiração e reúne os resíduos no reservatório transparente."],
  ["Precisa de fios ou mangueiras durante a limpeza?", "Não. O aparelho funciona com bateria interna recarregável, sem fios ou mangueiras durante o uso."],
  ["Quanto tempo dura a bateria?", "A autonomia é de até 1 hora e a recarga leva aproximadamente 2 horas. O tempo pode variar conforme as condições de uso."],
  ["Ele é bivolt?", "Sim. O carregamento é compatível com 110V/127V e 220V, conforme a descrição do produto."],
  ["Posso trocar ou devolver o produto?", "Você tem até 7 dias corridos após o recebimento para solicitar devolução, conforme o Código de Defesa do Consumidor."],
];
export const aquacleanStoreFaq = [
  ["Qual o prazo de entrega dos pedidos?", "A entrega do AquaClean é de 3 a 7 dias úteis, com frete grátis. Confira os dados de entrega antes de finalizar seu pedido."],
  ["Vocês entregam em todo o Brasil?", "O AquaClean tem envio para o Brasil. Informe seu CEP no checkout e confira o endereço de entrega do pedido."],
  ["Como acompanho meu pedido?", "Guarde o número do seu pedido. Após o envio, use o código de rastreio para acompanhar a entrega."],
  ["Quais formas de pagamento são aceitas?", "Para o AquaClean, a Loja Hiper aceita Pix. Ao finalizar o pedido, você recebe um QR code e o código Pix copia e cola."],
  ["Como sei se o Pix foi confirmado?", "Após pagar, mantenha a tela de pagamento aberta. Ela consulta o status e exibe a confirmação quando o pagamento é identificado."],
  ["Posso trocar ou devolver o produto?", "Você tem até 7 dias corridos após o recebimento para solicitar devolução, conforme o Código de Defesa do Consumidor."],
];
