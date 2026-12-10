import React from "react";
import MasterDataLayout from "../../../layouts/master-data/default";
import MasterInventory from "../../../components/shared/MasterDataMenu/inventory";

const MasterInventoryPage: React.FC = () => {
  return (
    <MasterDataLayout>
      <MasterInventory />
    </MasterDataLayout>
  );
};

export default MasterInventoryPage;
