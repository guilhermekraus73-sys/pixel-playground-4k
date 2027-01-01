import { useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { gelacarBrands, gelacarColors, gelacarModels, gelacarYears } from "@/lib/gelacar-cars";

function CarSelect({ label, value, options, disabled, placeholder, onChange }: {
  label: string; value: string; options: string[]; disabled: boolean; placeholder: string; onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={`car-${label}`}>{label}{value && <Check aria-hidden="true" className="ml-1 inline size-4 text-secondary" />}</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button id={`car-${label}`} type="button" variant="outline" role="combobox" aria-label={label} aria-expanded={open}
            disabled={disabled} className="h-12 w-full justify-between rounded-xl px-3 font-normal">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span className={`min-w-0 flex-1 truncate text-left ${value ? "text-primary" : "text-muted-foreground"}`}>{value || placeholder}</span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="theme-gelacar w-[var(--radix-popover-trigger-width)] rounded-xl p-1">
          <Command>
            <CommandInput aria-label={`Buscar ${label.toLowerCase()}`} placeholder={`Buscar ${label.toLowerCase()}`} className="h-12" />
            <CommandList className="max-h-60">
              <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem key={option} value={option} onSelect={() => { onChange(option); setOpen(false); }} className="cursor-pointer rounded-lg px-3 py-3 text-primary">
                    <span className="flex-1">{option}</span>{value === option && <Check aria-hidden="true" className="size-4" />}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function GelacarCarPicker({ type, brand, model, year, color, onChange }: {
  type: string; brand: string; model: string; year: string; color: string; onChange: (key: "marca" | "modelo" | "ano" | "cor", value: string) => void;
}) {
  const [manual, setManual] = useState(false);
  return (
    <div className="mt-5 border-t border-border pt-4">
      <p className="text-sm font-bold text-primary">Encontre seu carro</p>
      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {manual ? <>
          <div className="space-y-2"><Label htmlFor="gc-marca">Marca</Label><Input id="gc-marca" value={brand} maxLength={30} placeholder="ex.: Toyota" onChange={(e) => onChange("marca", e.target.value)} /></div>
          <div className="space-y-2"><Label htmlFor="gc-modelo">Modelo</Label><Input id="gc-modelo" value={model} maxLength={30} placeholder="ex.: Hilux" onChange={(e) => onChange("modelo", e.target.value)} /></div>
        </> : <>
          <CarSelect label="Marca" value={brand} options={gelacarBrands(type)} disabled={!type} placeholder={type ? "Selecione ou busque sua marca" : "Escolha o tipo primeiro"} onChange={(value) => onChange("marca", value)} />
          <CarSelect label="Modelo" value={model} options={gelacarModels(type, brand)} disabled={!brand} placeholder={brand ? "Selecione ou busque seu modelo" : "Escolha a marca primeiro"} onChange={(value) => onChange("modelo", value)} />
        </>}
        {manual ? <div className="space-y-2"><Label htmlFor="gc-ano">Ano</Label><Input id="gc-ano" value={year} maxLength={4} inputMode="numeric" placeholder="ex.: 2023" onChange={(e) => onChange("ano", e.target.value.replace(/\D/g, ""))} /></div>
          : <CarSelect label="Ano" value={year} options={gelacarYears()} disabled={!model} placeholder={model ? "Selecione o ano" : "Escolha o modelo primeiro"} onChange={(value) => onChange("ano", value)} />}
      </div>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-sm font-bold text-primary">Qual a cor do seu carro?</p>
        <div role="group" aria-label="Cor do carro" className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-3 xl:grid-cols-5">
          {gelacarColors.map((option) => (
            <button key={option} type="button" aria-pressed={color === option} onClick={() => onChange("cor", option)}
              className={`flex min-w-0 items-center gap-2 rounded-lg border px-2 py-3 text-xs font-medium text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${color === option ? "border-secondary bg-secondary/10 ring-1 ring-secondary" : "border-border bg-background hover:border-secondary/50"}`}>
              <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-border" style={{ backgroundColor: `var(--vehicle-${option.toLowerCase()})` }} />
              <span>{option}</span>
            </button>
          ))}
        </div>
      </div>
      <button type="button" className="mt-3 text-left text-xs font-medium text-muted-foreground underline-offset-4 hover:underline"
        onClick={() => { onChange("marca", ""); onChange("modelo", ""); setManual((value) => !value); }}>
        {manual ? "Voltar à busca de carros" : "Não encontrou seu carro? Informe manualmente →"}
      </button>
    </div>
  );
}