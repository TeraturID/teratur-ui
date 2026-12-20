import React from "react";
import { Input } from "antd";
import { Search } from "lucide-react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { usePersediaanData } from "@/features/inventori/hooks/usePersediaanData";
import { useTransferActions } from "@/features/inventori/hooks/useTransferActions";
import { useOpnameActions } from "@/features/inventori/hooks/useOpnameActions";
import { useWasteActions } from "@/features/inventori/hooks/useWasteActions";
import { ManajemenPersediaanHeader } from "@/features/inventori/components/ManajemenPersediaanHeader";
import { PersediaanTabs } from "@/features/inventori/components/PersediaanTabs";
import { TransferTable } from "@/features/inventori/components/TransferTable";
import { OpnameTable } from "@/features/inventori/components/OpnameTable";
import { WasteTable } from "@/features/inventori/components/WasteTable";
import { TransferModal } from "@/features/inventori/components/TransferModal";
import { OpnameModal } from "@/features/inventori/components/OpnameModal";
import { WasteModal } from "@/features/inventori/components/WasteModal";

export const ManajemenPersediaanPage: React.FC = () => {
  const data = usePersediaanData();
  const transferActions = useTransferActions({
    createTransfer: data.createTransfer,
    receiveTransfer: data.receiveTransfer,
    cancelTransfer: data.cancelTransfer,
    ingredients: data.ingredients,
  });
  const opnameActions = useOpnameActions({
    createOpname: data.createOpname,
    approveOpname: data.approveOpname,
    rejectOpname: data.rejectOpname,
    ingredients: data.ingredients,
  });
  const wasteActions = useWasteActions({
    recordWaste: data.recordWaste,
    ingredients: data.ingredients,
  });

  return (
    <MainLayout>
      <div className="space-y-6 pb-12 mx-auto">
        <ManajemenPersediaanHeader
          activeTab={data.activeTab}
          onOpenTransfer={() => transferActions.setIsTransferModalOpen(true)}
          onOpenOpname={() => opnameActions.setIsOpnameModalOpen(true)}
          onOpenWaste={() => wasteActions.setIsWasteModalOpen(true)}
        />

        <div className="bg-white p-5 rounded-2xl border border-[#E2E2E2] shadow-sm space-y-4">
          <PersediaanTabs
            activeTab={data.activeTab}
            onChange={data.setActiveTab}
            transferCount={data.transfers.length}
            opnameCount={data.opnames.length}
            wasteCount={data.wastes.length}
          />

          <div className="max-w-md">
            <Input
              prefix={<Search className="w-4 h-4 text-[#525252]" />}
              placeholder="Cari kata kunci data persediaan..."
              value={data.search}
              onChange={(e) => data.setSearch(e.target.value)}
              className="rounded-xl border-[#E2E2E2]"
              allowClear
            />
          </div>

          {data.activeTab === "transfer" && (
            <TransferTable
              transfers={data.transfers}
              onReceive={transferActions.handleReceiveTransfer}
              onCancel={transferActions.handleCancelTransfer}
            />
          )}
          {data.activeTab === "opname" && (
            <OpnameTable
              opnames={data.opnames}
              onApprove={opnameActions.handleApproveOpname}
              onReaudit={opnameActions.handleReauditOpname}
            />
          )}
          {data.activeTab === "waste" && <WasteTable wastes={data.wastes} />}
        </div>

        <TransferModal
          open={transferActions.isTransferModalOpen}
          form={transferActions.transferForm}
          warehouses={data.warehouses}
          ingredients={data.ingredients}
          isSubmitting={data.isSubmittingTransfer}
          onClose={() => transferActions.setIsTransferModalOpen(false)}
          onSubmit={transferActions.handleAddTransfer}
        />
        <OpnameModal
          open={opnameActions.isOpnameModalOpen}
          form={opnameActions.opnameForm}
          ingredients={data.ingredients}
          isSubmitting={data.isSubmittingOpname}
          onClose={() => opnameActions.setIsOpnameModalOpen(false)}
          onSubmit={opnameActions.handleAddOpname}
        />
        <WasteModal
          open={wasteActions.isWasteModalOpen}
          form={wasteActions.wasteForm}
          ingredients={data.ingredients}
          isSubmitting={data.isSubmittingWaste}
          onClose={() => wasteActions.setIsWasteModalOpen(false)}
          onSubmit={wasteActions.handleAddWaste}
        />
      </div>
    </MainLayout>
  );
};
