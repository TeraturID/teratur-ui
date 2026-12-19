import React from "react";
import type { WarehouseItem } from "@/features/master-data/types";
import { WarehouseCard } from "@/features/master-data/components/WarehouseCard";

interface WarehousesGridProps {
  filteredWarehouses: WarehouseItem[];
  onEdit: (warehouse: WarehouseItem) => void;
  onDelete: (id: string, name: string) => void;
}

export const WarehousesGrid: React.FC<WarehousesGridProps> = ({
  filteredWarehouses,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {filteredWarehouses.map((w) => (
        <WarehouseCard
          key={w.id}
          warehouse={w}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
