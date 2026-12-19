import { useState } from "react";
import { useTransfers } from "@/features/inventori/hooks/useTransfers";
import { useOpnames } from "@/features/inventori/hooks/useOpnames";
import { useWastes } from "@/features/inventori/hooks/useWastes";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import {
  MOCK_OPNAMES,
  MOCK_TRANSFERS,
  MOCK_WASTES,
} from "@/features/inventori/data/manajemenPersediaan";
import {
  mapOpname,
  mapTransfer,
  mapWaste,
} from "@/features/inventori/utils/persediaanMappers";
import type {
  PersediaanTab,
  StockOpnameItem,
  TransferItem,
  WasteItem,
} from "@/features/inventori/types";

export const usePersediaanData = () => {
  const [activeTab, setActiveTab] = useState<PersediaanTab>("transfer");
  const [localTransfers, setLocalTransfers] =
    useState<TransferItem[]>(MOCK_TRANSFERS);
  const [localOpnames, setLocalOpnames] =
    useState<StockOpnameItem[]>(MOCK_OPNAMES);
  const [localWastes, setLocalWastes] = useState<WasteItem[]>(MOCK_WASTES);
  const [search, setSearch] = useState("");

  const { transfers: beTransfers, createTransfer } = useTransfers();
  const { opnames: beOpnames, createOpname } = useOpnames();
  const { wastes: beWastes, recordWaste } = useWastes();
  const { ingredients } = useIngredients();

  const transfers: TransferItem[] =
    beTransfers && beTransfers.length > 0
      ? beTransfers.map(mapTransfer)
      : localTransfers;

  const opnames: StockOpnameItem[] =
    beOpnames && beOpnames.length > 0
      ? beOpnames.map(mapOpname)
      : localOpnames;

  const wastes: WasteItem[] =
    beWastes && beWastes.length > 0 ? beWastes.map(mapWaste) : localWastes;

  return {
    activeTab,
    setActiveTab,
    localTransfers,
    setLocalTransfers,
    localOpnames,
    setLocalOpnames,
    localWastes,
    setLocalWastes,
    search,
    setSearch,
    transfers,
    opnames,
    wastes,
    createTransfer,
    createOpname,
    recordWaste,
    ingredients,
  };
};
