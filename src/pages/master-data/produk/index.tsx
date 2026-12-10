import React from "react";
import { MasterDataLayout } from "../../../layouts";
import { ProdukMaster } from "../../../components";

const MasterProduk: React.FC = () => {
  return (
    <>
      <MasterDataLayout>
        <ProdukMaster />
      </MasterDataLayout>
    </>
  );
};

export default MasterProduk;
