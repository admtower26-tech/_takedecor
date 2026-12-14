import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteContent';
import {
  filterGalleryItems,
  GALLERY_CATEGORIES,
  type EventType,
  type GalleryCategory,
  type GalleryItem,
} from '../utils/quote';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  onRequestSimilar: (eventType: EventType, themeHint: string) => void;
}

export function GallerySection({ onRequestSimilar }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Todos');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems = filterGalleryItems(GALLERY_ITEMS, activeCategory);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-heading"
      className="border-t border-[#E7DFD3] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8C6A36]">
              Galeria de trabalhos
            </p>
            <h2
              id="galeria-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#1F1B18] sm:text-4xl"
            >
              Inspire-se com produções realizadas na região.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar galeria por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F3EDE4] p-1.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36] ${
                    isActive
                      ? 'bg-white text-[#1F1B18] shadow-xs'
                      : 'text-[#5C534B] hover:text-[#1F1B18]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          {visibleItems.map((item, idx) => {
            const isWide =
              activeCategory === 'Todos' && (idx === 0 || idx === 1);
            const gridSpan = isWide ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <article
                key={item.id}
                className={`group overflow-hidden rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] ${gridSpan}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Ampliar foto: ${item.title} (${item.location})`}
                  className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EDE4]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1F1B18]/75 text-white backdrop-blur-xs transition-opacity duration-150 group-hover:bg-[#1F1B18]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs text-[#5C534B]">
                      <span>{item.category}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.location}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1F1B18]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#5C534B]">
                      {item.palette}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B18]/80 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-xl border border-[#E7DFD3] bg-[#FAF8F5] shadow-2xl lg:grid-cols-12"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Fechar visualização ampliada"
              className="absolute top-3.5 right-3.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#1F1B18] text-white transition-colors hover:bg-[#3A322C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[4/3] w-full bg-[#F3EDE4] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <ResilientImage
                src={selectedItem.imageUrl}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#8C6A36]">
                  <span>{selectedItem.category}</span>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedItem.location}</span>
                </p>

                <h3
                  id="lightbox-title"
                  className="mt-2 pr-10 font-serif text-2xl font-semibold text-[#1F1B18] sm:text-3xl"
                >
                  {selectedItem.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#5C534B]">
                  {selectedItem.description}
                </p>

                <div className="mt-5 border-t border-[#E7DFD3] pt-4">
                  <p className="text-xs font-semibold text-[#1F1B18]">
                    Paleta utilizada
                  </p>
                  <p className="mt-1 text-sm text-[#5C534B]">
                    {selectedItem.palette}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => {
                    const item = selectedItem;
                    setSelectedItem(null);
                    onRequestSimilar(
                      item.eventType,
                      `${item.title} (${item.palette})`
                    );
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#1F1B18] px-5 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-150 hover:bg-[#3A322C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6A36]"
                >
                  <span>Quero um orçamento nesse estilo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
