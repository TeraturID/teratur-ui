import type { TableProps } from "antd";
import type { StockItem } from "../types";
import {
  BarangCell,
  MutasiCell,
  NilaiStokCell,
  ReorderCell,
  StatusStokCell,
  StokAkhirCell,
} from "./StokTableCells";

export const stockColumns: TableProps<StockItem>["columns"] = [
  {
    title: "Barang & Kode",
    dataIndex: "namaBarang",
    key: "namaBarang",
    render: (_: unknown, record: StockItem) => <BarangCell record={record} />,
  },
  {
    title: "Mutasi Periode Ini",
    key: "mutasi",
    render: (_: unknown, record: StockItem) => <MutasiCell record={record} />,
  },
  {
    title: "Sisa Stok Saat Ini",
    dataIndex: "stokAkhir",
    key: "stokAkhir",
    sorter: (a: StockItem, b: StockItem) => a.stokAkhir - b.stokAkhir,
    render: (stokAkhir: number, record: StockItem) => (
      <StokAkhirCell stokAkhir={stokAkhir} record={record} />
    ),
  },
  {
    title: "Status Stok",
    dataIndex: "statusStok",
    key: "statusStok",
    render: (status: StockItem["statusStok"]) => (
      <StatusStokCell status={status} />
    ),
  },
  {
    title: "Analisis Re-Order (ROP)",
    key: "reorder",
    render: (_: unknown, record: StockItem) => <ReorderCell record={record} />,
  },
  {
    title: "Nilai Stok (Rp)",
    dataIndex: "totalNilai",
    key: "totalNilai",
    sorter: (a: StockItem, b: StockItem) => a.totalNilai - b.totalNilai,
    render: (val: number, record: StockItem) => (
      <NilaiStokCell val={val} record={record} />
    ),
  },
];
