import React from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  Statistic,
  Progress,
  Space,
  Table,
  Tag,
  Button,
} from "antd";
import {
  ArrowUpOutlined,
  AlertOutlined,
  HomeOutlined,
  HistoryOutlined,
  PlusOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

// Palette Warna Sesuai Request (Dikombinasikan dengan Soft BG)
const tokens = {
  brandBlue: "#337DBC",
  brandBlueLight: "#4A9AD9",
  brandGreen: "#84C163",
  brandGreenLight: "#97D06F",
  brandTeal: "#63B7B0",
  textDark: "#1E293B", // Modifikasi Hitam agar lebih lembut di mata (Formal & Soft)
  textMuted: "#64748B",
  bgWorkspace: "#F8FAFC",
  borderLight: "#E2E8F0",
};

const MasterDataPersediaan: React.FC = () => {
  // Data dummy formal untuk tabel mutasi stok terakhir
  const dataStokTerakhir = [
    {
      key: "1",
      kode: "SKU-BRG-001",
      nama: "Bahan Baku Utama A",
      tipe: "Masuk",
      jumlah: "1,200 Kg",
      status: "Aman",
    },
    {
      key: "2",
      kode: "SKU-BRG-042",
      nama: "Kemasan Box Premium",
      tipe: "Keluar",
      jumlah: "450 Pcs",
      status: "Menipis",
    },
    {
      key: "3",
      kode: "SKU-BRG-089",
      nama: "Zat Aditif Formula B",
      tipe: "Masuk",
      jumlah: "200 Ltr",
      status: "Aman",
    },
  ];

  const columns = [
    {
      title: "Kode Item",
      dataIndex: "kode",
      key: "kode",
      render: (text: string) => (
        <Text strong color={tokens.textDark}>
          {text}
        </Text>
      ),
    },
    { title: "Nama Item", dataIndex: "nama", key: "nama" },
    {
      title: "Mutasi",
      dataIndex: "tipe",
      key: "tipe",
      render: (tipe: string) => (
        <span
          style={{
            color: tipe === "Masuk" ? tokens.brandGreen : tokens.brandBlue,
            fontWeight: 500,
          }}
        >
          {tipe}
        </span>
      ),
    },
    { title: "Volume", dataIndex: "jumlah", key: "jumlah" },
    {
      title: "Status Level",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag
          color={status === "Aman" ? `${tokens.brandGreen}15` : "#FEF3C7"}
          style={{
            color: status === "Aman" ? tokens.brandGreen : "#D97706",
            border: "none",
            fontWeight: 600,
          }}
        >
          {status}
        </Tag>
      ),
    },
  ];

  return (
    <div
      style={{
        background: tokens.bgWorkspace,
        padding: "32px",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: 1250, margin: "0 auto" }}>
        {/* Header Section dengan Aksi Utama */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
          }}
        >
          <div>
            <Title
              level={3}
              style={{ margin: 0, color: tokens.textDark, fontWeight: 700 }}
            >
              Master Data Persediaan
            </Title>
            <Text type="secondary" style={{ color: tokens.textMuted }}>
              Pemantauan real-time volume stok, kapasitas gudang, dan pergerakan
              logistik.
            </Text>
          </div>
          <Space>
            <Button icon={<FileTextOutlined />} style={{ borderRadius: 8 }}>
              Export Laporan
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              style={{
                background: tokens.brandBlue,
                borderRadius: 8,
                border: "none",
              }}
            >
              Tambah Item Stok
            </Button>
          </Space>
        </div>

        {/* Layout Utama */}
        <Row gutter={[24, 24]}>
          {/* CARD 1: Ringkasan Eksekutif & Metrik Utama */}
          <Col xs={24} md={16}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 20px rgba(51, 125, 188, 0.03)",
                border: `1px solid ${tokens.borderLight}`,
              }}
              bodyStyle={{ padding: "28px" }}
            >
              <div style={{ marginBottom: 20 }}>
                <Text
                  style={{
                    fontWeight: 600,
                    color: tokens.textDark,
                    fontSize: 16,
                  }}
                >
                  Ringkasan Valuasi & Kondisi
                </Text>
              </div>
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Statistic
                    title={
                      <span style={{ color: tokens.textMuted }}>
                        Total Nilai Persediaan Aktif
                      </span>
                    }
                    value={4829300000}
                    precision={0}
                    prefix="Rp"
                    valueStyle={{
                      color: tokens.brandBlue,
                      fontWeight: 700,
                      fontSize: 28,
                    }}
                  />
                  <div style={{ marginTop: 8 }}>
                    <Text
                      type="success"
                      style={{
                        color: tokens.brandGreen,
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      <ArrowUpOutlined /> +4.2% Bulan ini
                    </Text>
                  </div>
                </Col>
                <Col span={12}>
                  <Statistic
                    title={
                      <span style={{ color: tokens.textMuted }}>
                        Item Kategori Aktif
                      </span>
                    }
                    value={1420}
                    suffix="SKU"
                    valueStyle={{
                      color: tokens.textDark,
                      fontWeight: 700,
                      fontSize: 28,
                    }}
                  />
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <AlertOutlined style={{ color: "#EF4444" }} />
                    <Text style={{ color: tokens.textMuted, fontSize: 13 }}>
                      <span style={{ color: "#EF4444", fontWeight: 600 }}>
                        12 Item
                      </span>{" "}
                      memerlukan re-order segera.
                    </Text>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* CARD 2: Utilitas Kapasitas Ruang Gudang */}
          <Col xs={24} md={8}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 20px rgba(51, 125, 188, 0.03)",
                border: `1px solid ${tokens.borderLight}`,
                height: "100%",
              }}
              bodyStyle={{
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 4,
                  }}
                >
                  <HomeOutlined
                    style={{ color: tokens.brandTeal, fontSize: 16 }}
                  />
                  <Text
                    style={{
                      fontWeight: 600,
                      color: tokens.textDark,
                      fontSize: 16,
                    }}
                  >
                    Utilitas Gudang Utama
                  </Text>
                </div>
                <Text style={{ color: tokens.textMuted, fontSize: 13 }}>
                  Beban volume penyimpanan ruang rak
                </Text>
              </div>

              <div style={{ textAlign: "center", margin: "24px 0" }}>
                <Progress
                  type="dashboard"
                  percent={78}
                  strokeColor={{
                    "0%": tokens.brandTeal,
                    "100%": tokens.brandBlue,
                  }}
                  width={130}
                  strokeWidth={8}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  background: "#F1F5F9",
                  padding: "10px 14px",
                  borderRadius: 10,
                }}
              >
                <Text style={{ fontSize: 13, color: tokens.textMuted }}>
                  Kapasitas Tersedia
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: tokens.textDark,
                  }}
                >
                  4,500 / 6,000 Cbm
                </Text>
              </div>
            </Card>
          </Col>

          {/* CARD 3: Log Logistik & Mutasi Stok Terakhir */}
          <Col span={24}>
            <Card
              bordered={false}
              style={{
                borderRadius: 16,
                boxShadow: "0 4px 20px rgba(51, 125, 188, 0.03)",
                border: `1px solid ${tokens.borderLight}`,
              }}
              bodyStyle={{ padding: "24px 0" }} // Padding kiri kanan 0 agar tabel menempel rapi secara elegan
            >
              <div
                style={{
                  padding: "0 24px 16px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <HistoryOutlined
                  style={{ color: tokens.brandBlue, fontSize: 18 }}
                />
                <Text
                  style={{
                    fontWeight: 600,
                    color: tokens.textDark,
                    fontSize: 16,
                  }}
                >
                  Aktivitas Mutasi Stok Terakhir
                </Text>
              </div>

              <Table
                columns={columns}
                dataSource={dataStokTerakhir}
                pagination={false}
                style={{ fontSize: "14px" }}
                className="custom-elegant-table"
              />
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default MasterDataPersediaan;
