import React from "react";
import MasterDataLayout from "../../../layouts/master-data/default";
import MasterBahanBaku from "../../../components/shared/MasterDataMenu/bahan-baku";

const MasterBahanBakuPage: React.FC = () => {
  return (
    <MasterDataLayout>
      <MasterBahanBaku />
    </MasterDataLayout>
  );
};

export default MasterBahanBakuPage;
