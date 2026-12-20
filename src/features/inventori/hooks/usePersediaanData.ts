import { useState } from "react";
import { useTransfers } from "@/features/inventori/hooks/useTransfers";
import { useOpnames } from "@/features/inventori/hooks/useOpnames";
import { useWastes } from "@/features/inventori/hooks/useWastes";
import { useIngredients } from "@/features/core/hooks/useIngredients";
import { useAllWarehouses } from "@/features/core/hooks/useOutlets";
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
  const [search, setSearch] = useState("");

  const {
    transfers: beTransfers,
    createTransfer,
    receiveTransfer,
    cancelTransfer,
    isCreatingTransfer,
    isReceivingTransfer,
    isCancellingTransfer,
  } = useTransfers();
  const {
    opnames: beOpnames,
    createOpname,
    approveOpname,
    rejectOpname,
    isCreatingOpname,
    isApprovingOpname,
    isRejectingOpname,
  } = useOpnames();
  const { wastes: beWastes, recordWaste, isRecordingWaste } = useWastes();
  const { ingredients } = useIngredients();
  const { warehouses } = useAllWarehouses();

  const transfers: TransferItem[] = beTransfers.map(mapTransfer);
  const opnames: StockOpnameItem[] = beOpnames.map(mapOpname);
  const wastes: WasteItem[] = beWastes.map(mapWaste);

  return {
    activeTab,
    setActiveTab,
    search,
    setSearch,
    transfers,
    opnames,
    wastes,
    warehouses,
    ingredients,
    createTransfer,
    receiveTransfer,
    cancelTransfer,
    createOpname,
    approveOpname,
    rejectOpname,
    recordWaste,
    isSubmittingTransfer: isCreatingTransfer || isReceivingTransfer || isCancellingTransfer,
    isSubmittingOpname: isCreatingOpname || isApprovingOpname || isRejectingOpname,
    isSubmittingWaste: isRecordingWaste,
  };
};
