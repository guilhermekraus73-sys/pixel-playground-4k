import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { gameStories } from "@/lib/game-catalog";

export function GameStoriesCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return <Carousel aria-label="Publicaciones de jugadores" opts={{ align: "start", loop: true }} setApi={setApi} data-ready={Boolean(api)} className="mx-auto max-w-3xl">
    <div className="relative">
      <CarouselContent className="-ml-4 sm:-ml-7">
        {gameStories.map((src, i) => <CarouselItem key={src} aria-label={`Publicación ${i + 1} de ${gameStories.length}`} className="basis-[80%] pl-4 sm:basis-1/3 sm:pl-7">
          <img src={src} alt={`Publicación de un usuario en la tienda original ${i + 1}`} loading="lazy" width={400} height={700} className="aspect-[4/7] w-full object-contain" />
        </CarouselItem>)}
      </CarouselContent>
      <button type="button" aria-label="Publicación anterior" onClick={() => api?.scrollPrev()} className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-foreground/65 text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"><ChevronLeft className="size-6" /></button>
      <button type="button" aria-label="Publicación siguiente" onClick={() => api?.scrollNext()} className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-foreground/65 text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"><ChevronRight className="size-6" /></button>
    </div>
    <div className="mt-4 flex justify-center" aria-label="Elegir publicación">
      {gameStories.map((src, i) => <button type="button" key={src} aria-label={`Ir a publicación ${i + 1}`} aria-pressed={selected === i} onClick={() => api?.scrollTo(i)} className="grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-foreground"><span className={`rounded-full ${selected === i ? "size-2.5 bg-foreground" : "size-1.5 bg-foreground/45"}`} /></button>)}
    </div>
  </Carousel>;
}