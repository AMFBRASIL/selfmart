import { useMemo, useState } from "react";
import { Check, RotateCcw, ShoppingCart } from "lucide-react";
import { SEO } from "@/components/SEO";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "selfmart-lista-mercado-v1";

type CategoryId = "bebidas" | "mercearia" | "churrasco" | "higiene";
type FilterId = "todos" | "faltam" | "comprados";

interface MarketItem {
  id: string;
  name: string;
  qty: string;
  detail: string;
  category: CategoryId;
}

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "bebidas", label: "Bebidas" },
  { id: "mercearia", label: "Mercearia" },
  { id: "churrasco", label: "Churrasco" },
  { id: "higiene", label: "Higiene" },
];

const ITEMS: MarketItem[] = [
  {
    id: "agua-com-gas",
    name: "Água com gás",
    qty: "48 un",
    detail: "4 fardos de 12 · 500 ml",
    category: "bebidas",
  },
  {
    id: "cerveja-sem-alcool",
    name: "Cerveja sem álcool",
    qty: "36 un",
    detail: "3 fardos de 12",
    category: "bebidas",
  },
  {
    id: "heineken",
    name: "Pacote de cerveja Heineken",
    qty: "4 pct",
    detail: "Fardo de 12 latas",
    category: "bebidas",
  },
  {
    id: "brahma",
    name: "Pacote de Brahma",
    qty: "6 pct",
    detail: "Fardo de 12 latas",
    category: "bebidas",
  },
  {
    id: "original",
    name: "Pacote de Original",
    qty: "6 pct",
    detail: "Fardo de 12 latas",
    category: "bebidas",
  },
  {
    id: "arroz",
    name: "Arroz",
    qty: "15 pct",
    detail: "Pacotes de 1 kg",
    category: "mercearia",
  },
  {
    id: "oleo",
    name: "Óleo",
    qty: "8 un",
    detail: "Garrafas de 900 ml",
    category: "mercearia",
  },
  {
    id: "torrada-pao",
    name: "Torrada ou pão de forma",
    qty: "6 pct",
    detail: "Poucas unidades",
    category: "mercearia",
  },
  {
    id: "carvao",
    name: "Carvão",
    qty: "8 sacos",
    detail: "Sacos de 4 kg",
    category: "churrasco",
  },
  {
    id: "lenha",
    name: "Lenha",
    qty: "5 feixes",
    detail: "Para o fim de semana",
    category: "churrasco",
  },
  {
    id: "acendedor",
    name: "Acendedor",
    qty: "8 un",
    detail: "Gel ou cubos",
    category: "churrasco",
  },
  {
    id: "isqueiro-fosforo",
    name: "Isqueiro ou fósforo",
    qty: "12 un",
    detail: "Um ou outro",
    category: "churrasco",
  },
  {
    id: "talher-descartavel",
    name: "Talher descartável",
    qty: "4 pct",
    detail: "Cerca de 40 kits",
    category: "churrasco",
  },
  {
    id: "sabonete",
    name: "Sabonete",
    qty: "12 un",
    detail: "Barras",
    category: "higiene",
  },
  {
    id: "kit-shampoo",
    name: "Kit shampoo e condicionador",
    qty: "8 kits",
    detail: "Um kit por unidade",
    category: "higiene",
  },
  {
    id: "escova-dente",
    name: "Escova de dente",
    qty: "12 un",
    detail: "Adulto",
    category: "higiene",
  },
  {
    id: "desodorante",
    name: "Desodorante",
    qty: "12 un",
    detail: "Aerosol ou roll-on",
    category: "higiene",
  },
  {
    id: "protetor-solar",
    name: "Protetor solar",
    qty: "10 un",
    detail: "FPS 30 ou mais",
    category: "higiene",
  },
  {
    id: "repelente",
    name: "Repelente",
    qty: "10 un",
    detail: "Spray ou loção",
    category: "higiene",
  },
  {
    id: "absorvente",
    name: "Absorvente",
    qty: "10 pct",
    detail: "Pacotes",
    category: "higiene",
  },
  {
    id: "aparelho-barbear",
    name: "Aparelho de barbear",
    qty: "8 un",
    detail: "Descartável",
    category: "higiene",
  },
  {
    id: "lenco-umidecido",
    name: "Lenço umedecido",
    qty: "12 pct",
    detail: "Pacotes",
    category: "higiene",
  },
];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "faltam", label: "Faltam" },
  { id: "comprados", label: "Comprados" },
];

function loadChecked(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id): id is string => typeof id === "string"));
  } catch {
    return new Set();
  }
}

function saveChecked(ids: Set<string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

const ListaMercado = () => {
  const [checked, setChecked] = useState<Set<string>>(loadChecked);
  const [filter, setFilter] = useState<FilterId>("todos");
  const [confirmClear, setConfirmClear] = useState(false);

  const boughtCount = useMemo(
    () => ITEMS.filter((item) => checked.has(item.id)).length,
    [checked],
  );
  const progress = Math.round((boughtCount / ITEMS.length) * 100);

  const toggle = (id: string) => {
    setConfirmClear(false);
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveChecked(next);
      return next;
    });
  };

  const clearAll = () => {
    if (checked.size === 0) return;
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    const empty = new Set<string>();
    setChecked(empty);
    saveChecked(empty);
    setConfirmClear(false);
  };

  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-background text-foreground">
      <SEO
        title="Lista de mercado"
        description="Lista de compras da loja Selfmart para o fim de semana."
        noindex
      />

      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto w-full max-w-lg px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <ShoppingCart className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-primary">Selfmart</p>
                  <h1 className="text-lg font-semibold leading-tight">Lista de mercado</h1>
                </div>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Compra para a loja, cerca de 100 pessoas no fim de semana. {boughtCount} de {ITEMS.length} comprados.
              </p>
            </div>
            <button
              type="button"
              onClick={clearAll}
              disabled={checked.size === 0}
              className="mt-0.5 inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium text-muted-foreground disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {confirmClear ? "Confirmar" : "Limpar"}
            </button>
          </div>

          <div
            className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={boughtCount}
            aria-valuemin={0}
            aria-valuemax={ITEMS.length}
            aria-label="Itens já comprados"
          >
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {FILTERS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setConfirmClear(false);
                  setFilter(option.id);
                }}
                aria-pressed={filter === option.id}
                className={cn(
                  "h-11 rounded-full px-2 text-sm font-medium",
                  filter === option.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-6">
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          Quantidades sugeridas para abastecer a loja num fim de semana. Toque no check para riscar o que já foi pago. As marcações ficam salvas neste celular.
        </p>

        <div className="space-y-6">
          {CATEGORIES.map((category) => {
            const categoryItems = ITEMS.filter((item) => item.category === category.id);
            const visible = categoryItems.filter((item) => {
              const isChecked = checked.has(item.id);
              if (filter === "faltam") return !isChecked;
              if (filter === "comprados") return isChecked;
              return true;
            });
            if (visible.length === 0) return null;

            const categoryBought = categoryItems.filter((item) => checked.has(item.id)).length;

            return (
              <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                <div className="mb-2 flex items-baseline justify-between px-1">
                  <h2 id={`cat-${category.id}`} className="text-sm font-semibold">
                    {category.label}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {categoryBought} de {categoryItems.length}
                  </p>
                </div>
                <ul className="space-y-2">
                  {visible.map((item) => {
                    const isChecked = checked.has(item.id);
                    return (
                      <li key={item.id}>
                        <label
                          className={cn(
                            "flex min-h-16 cursor-pointer touch-manipulation select-none items-start gap-3 rounded-2xl border border-border bg-card px-3 py-3",
                            isChecked && "border-transparent bg-muted/70",
                          )}
                        >
                          <span className="relative mt-0.5 h-11 w-11 shrink-0">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggle(item.id)}
                              aria-label={`${isChecked ? "Desmarcar" : "Marcar"} ${item.name} como comprado`}
                              className="peer h-11 w-11 appearance-none rounded-xl border-2 border-primary bg-background checked:border-primary checked:bg-primary"
                            />
                            <Check
                              aria-hidden
                              strokeWidth={3}
                              className="pointer-events-none absolute inset-0 m-auto hidden h-5 w-5 text-primary-foreground peer-checked:block"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-3">
                              <span
                                className={cn(
                                  "min-w-0 flex-1 text-base font-medium leading-snug [overflow-wrap:anywhere]",
                                  isChecked && "text-muted-foreground line-through",
                                )}
                              >
                                {item.name}
                              </span>
                              <span
                                className={cn(
                                  "shrink-0 pt-0.5 text-right text-sm font-semibold tabular-nums",
                                  isChecked && "text-muted-foreground line-through",
                                )}
                              >
                                {item.qty}
                              </span>
                            </span>
                            <span
                              className={cn(
                                "mt-0.5 block text-sm leading-snug text-muted-foreground",
                                isChecked && "line-through",
                              )}
                            >
                              {item.detail}
                            </span>
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        {filter !== "todos" && ITEMS.every((item) => (filter === "comprados" ? !checked.has(item.id) : checked.has(item.id))) && (
          <p className="rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            {filter === "comprados" ? "Nenhum item marcado ainda." : "Tudo desta lista já foi comprado."}
          </p>
        )}
      </main>
    </div>
  );
};

export default ListaMercado;
