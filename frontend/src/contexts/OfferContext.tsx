// contexts/OfferContext.tsx
"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Offer, NetworkType, OfferFilters, UpdateOfferPayload,CreateOfferPayload } from "../types/Offres.types";
import { offerService } from "../services/offresServices";

interface OfferContextType {
  offers: Offer[];
  filteredOffers: Offer[];
  loading: boolean;
  error: string | null;
  selectedNetwork: NetworkType | null;
  filters: OfferFilters;
  
  // Actions
  fetchOffers: (filters?: OfferFilters) => Promise<void>;
  fetchOffersByNetwork: (network: NetworkType) => Promise<void>;
  fetchSellerOffers: (sellerId: string) => Promise<void>;
  createOffer: (data: CreateOfferPayload) => Promise<Offer>;
  updateOffer: (id: string, data: UpdateOfferPayload) => Promise<Offer>;
  deleteOffer: (id: string) => Promise<void>;
  searchOffers: (query: string) => Promise<void>;
  setNetworkFilter: (network: NetworkType | null) => void;
  setFilters: (filters: OfferFilters) => void;
  clearFilters: () => void;
  refresh: () => Promise<void>;
}

const OfferContext = createContext<OfferContextType | undefined>(undefined);

interface OfferProviderProps {
  children: ReactNode;
}

export const OfferProvider = ({ children }: OfferProviderProps) => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [filteredOffers, setFilteredOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkType | null>(null);
  const [filters, setFiltersState] = useState<OfferFilters>({});

  const fetchOffers = async (customFilters?: OfferFilters) => {
    setLoading(true);
    setError(null);
    try {
      const allFilters = { ...filters, ...customFilters };
      const data = await offerService.getAll(allFilters);
      setOffers(data);
      applyFilters(data, allFilters);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  const fetchOffersByNetwork = async (network: NetworkType) => {
    setSelectedNetwork(network);
    await fetchOffers({ network, isActive: true });
  };

  const fetchSellerOffers = async (sellerId: string) => {
    setLoading(true);
    try {
      const data = await offerService.getSellerWithOffers(sellerId);
      setOffers(data.offers);
      setFilteredOffers(data.offers);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  const createOffer = async (data: CreateOfferPayload): Promise<Offer> => {
    setLoading(true);
    try {
      const newOffer = await offerService.create(data);
      setOffers(prev => [newOffer, ...prev]);
      return newOffer;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de création");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateOffer = async (id: string, data: UpdateOfferPayload): Promise<Offer> => {
    setLoading(true);
    try {
      const updated = await offerService.update(id, data);
      setOffers(prev => prev.map(offer => 
        offer._id === id ? updated : offer
      ));
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de mise à jour");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteOffer = async (id: string): Promise<void> => {
    setLoading(true);
    try {
      await offerService.delete(id);
      setOffers(prev => prev.filter(offer => offer._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de suppression");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchOffers = async (query: string) => {
    if (!query.trim()) {
      setFilteredOffers(offers);
      return;
    }
    setLoading(true);
    try {
      const results = await offerService.search(query, selectedNetwork || undefined);
      setFilteredOffers(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de recherche");
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (offersList: Offer[], currentFilters: OfferFilters) => {
    let filtered = [...offersList];
    
    if (currentFilters.network) {
      filtered = filtered.filter(offer => offer.network === currentFilters.network);
    }
    
    if (currentFilters.minPriceFC) {
      filtered = filtered.filter(offer => offer.priceFC >= currentFilters.minPriceFC!);
    }
    
    if (currentFilters.maxPriceFC) {
      filtered = filtered.filter(offer => offer.priceFC <= currentFilters.maxPriceFC!);
    }
    
    if (currentFilters.isActive !== undefined) {
      filtered = filtered.filter(offer => offer.isActive === currentFilters.isActive);
    }
    
    setFilteredOffers(filtered);
  };

  const setNetworkFilter = (network: NetworkType | null) => {
    setSelectedNetwork(network);
    const newFilters = network ? { ...filters, network } : { ...filters };
    if (!network) delete newFilters.network;
    setFiltersState(newFilters);
    applyFilters(offers, newFilters);
  };

  const setFilters = (newFilters: OfferFilters) => {
    setFiltersState(newFilters);
    applyFilters(offers, newFilters);
  };

  const clearFilters = () => {
    setFiltersState({});
    setSelectedNetwork(null);
    setFilteredOffers(offers);
  };

  const refresh = async () => {
    await fetchOffers();
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  useEffect(() => {
    applyFilters(offers, filters);
  }, [offers, filters]);

  return (
    <OfferContext.Provider
      value={{
        offers,
        filteredOffers,
        loading,
        error,
        selectedNetwork,
        filters,
        fetchOffers,
        fetchOffersByNetwork,
        fetchSellerOffers,
        createOffer,
        updateOffer,
        deleteOffer,
        searchOffers,
        setNetworkFilter,
        setFilters,
        clearFilters,
        refresh,
      }}
    >
      {children}
    </OfferContext.Provider>
  );
};

/* Hook sécurisé */
export const useOfferContext = (): OfferContextType => {
  const context = useContext(OfferContext);
  if (!context) {
    throw new Error("useOfferContext must be used within OfferProvider");
  }
  return context;
};