'use client';

import Link from 'next/link';
import FittedImage from '@/components/public/FittedImage';
import { Property } from '@/types';
import { Heart, MapPin, Bed, Bath, Maximize2, Badge } from 'lucide-react';
import { useAppSettings } from '@/lib/settings-context';

interface PropertyCardProps {
  property: Property;
  isFavorited?: boolean;
  onFavoritToggle?: (propertyId: string) => void;
}

export default function PropertyCard({
  property,
  isFavorited = false,
  onFavoritToggle,
}: PropertyCardProps) {
  const settings = useAppSettings();

  const images = property.property_images ?? [];
  const coverImageUrl =
    images.find((img) => img.is_main)?.image_url ?? images[0]?.image_url ?? '/placeholder.jpg';

  const propertyTypeLabel: Record<string, string> = {
    house: 'Casa',
    apartment: 'Apartamento',
    land: 'Terreno',
    commercial: 'Comercial',
    garage: 'Garagem',
    farm: 'Fazenda',
    other: 'Outro',
  };

  const purposeLabel: Record<string, string> = {
    sale: 'Venda',
    rent: 'Aluguel',
    temporary: 'Temporada',
  };

  return (
    <div className="card-premium bg-white rounded-xl shadow-md overflow-hidden border border-transparent hover:border-gold-300">
      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] bg-navy-950 overflow-hidden group">
        <FittedImage
          src={coverImageUrl}
          alt={property.title}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
          aria-hidden="true"
        />

        {/* Clicar na foto abre o imovel. Fica escondido do leitor de tela e do
            teclado de proposito: o titulo e o botao abaixo ja levam ao mesmo
            lugar, entao aqui seria so repeticao. */}
        <Link
          href={`/imoveis/${property.id}`}
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 z-10"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          {property.is_opportunity && (
            <span className="bg-navy-900 text-gold-300 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 border border-gold-400/40">
              <Badge className="w-3 h-3" />
              Oportunidade
            </span>
          )}
          {property.is_exclusive && (
            <span className="bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950 px-3 py-1 rounded-full text-xs font-semibold">
              Exclusivo
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => onFavoritToggle?.(property.id)}
          className="absolute top-4 right-4 z-20 p-2 bg-white rounded-full shadow hover:bg-gray-100 transition-colors"
          aria-label={
            isFavorited
              ? `Remover ${property.title} dos favoritos`
              : `Adicionar ${property.title} aos favoritos`
          }
          aria-pressed={isFavorited}
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorited
                ? 'fill-red-500 text-red-500'
                : 'text-gray-400 hover:text-red-500'
            }`}
          />
        </button>

        {/* Price Badge */}
        <div className="absolute bottom-4 right-4 z-20 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 px-4 py-2 rounded-lg font-bold shadow-[var(--shadow-gold)]">
          R$ {property.value.toLocaleString('pt-BR')}
          {property.purpose === 'rent' && (
            <span className="text-xs font-semibold">/mês</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Purpose */}
        <div className="mb-3">
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-bold text-lg line-clamp-2">
              <Link
                href={`/imoveis/${property.id}`}
                className="text-navy-950 transition-colors hover:text-gold-600"
              >
                {property.title}
              </Link>
            </h3>
            <span className="bg-navy-50 text-navy-900 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap">
              {purposeLabel[property.purpose]}
            </span>
          </div>
          <span className="text-xs text-gray-500">Código: {property.code}</span>
        </div>

        {/* Location */}
        <div className="flex items-start gap-1 mb-3 text-sm text-gray-600">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium">{property.neighborhood}</p>
            <p className="text-xs">{property.city}</p>
          </div>
        </div>

        {/* Type */}
        <p className="text-sm text-gray-700 mb-3 font-medium">
          {propertyTypeLabel[property.type]}
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-2 mb-4 pt-3 border-t border-gray-100">
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <Bed className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-sm font-semibold text-navy-950">{property.bedrooms}</p>
            <p className="text-xs text-gray-500">Quartos</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <Bath className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-sm font-semibold text-navy-950">{property.bathrooms}</p>
            <p className="text-xs text-gray-500">Banheiros</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1">
              <Maximize2 className="w-5 h-5 text-gold-600" />
            </div>
            <p className="text-sm font-semibold text-navy-950">
              {Math.round(property.total_area)}m²
            </p>
            <p className="text-xs text-gray-500">Área</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-2">
          <Link
            href={`/imoveis/${property.id}`}
            className="flex-1 px-4 py-2 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors text-center font-semibold"
          >
            Ver Detalhes
          </Link>
          <a
            href={`https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
              `Tenho interesse no imóvel: ${property.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              fetch(`/api/properties/${property.id}/contact`, { method: 'POST' }).catch(() => {});
            }}
            className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-center font-semibold"
          >
            Interessado
          </a>
        </div>
      </div>
    </div>
  );
}
