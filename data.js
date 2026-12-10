// ============================================================================
// Equipment database — Flake Ice Machines (Snowkey), Ice Generators (GENEGLACE),
// Plate Heat Exchangers (Thermowave thermolineVario)
// All figures transcribed directly from manufacturer catalogues supplied by the user.
// ============================================================================
// Thermowave — tách từ EEselect ngày 2026-11-26.
// ============================================================================

const DATABASE = {
 "brands": [
  {
   "id": "thermowave",
   "name": "Thermowave",
   "fullName": "Thermowave — thermolineVario Plate Heat Exchangers",
   "color": "#00838f",
   "productLines": [
    {
     "id": "gasketed",
     "name": "thermolineVario — Gasketed (bắt gioăng)",
     "kind": "capacity",
     "reqTemplate": "phe",
     "capacityField": "areaMax",
     "capacityUnit": "m²",
     "capacityLabel": "Diện tích trao đổi nhiệt cần (m² max)",
     "note": "Kích thước: L=250-4000mm tùy model (số tấm điều chỉnh được). Áp suất -1/30 bar.",
     "models": [
      {
       "model": "TL90",
       "frameType": "T",
       "H": 845,
       "B": 335,
       "L": "250-2000",
       "DN": "DN40 / DN25",
       "areaMax": 43,
       "weightRange": "120-600",
       "volRange": "0-46"
      },
      {
       "model": "TL150",
       "frameType": "T",
       "H": 1105,
       "B": 335,
       "L": "250-2000",
       "DN": "DN40 / DN25",
       "areaMax": 70,
       "weightRange": "160-830",
       "volRange": "0-70"
      },
      {
       "model": "TL250",
       "frameType": "T",
       "H": 1140,
       "B": 550,
       "L": "500-4000",
       "DN": "DN100",
       "areaMax": 236,
       "weightRange": "510-1820",
       "volRange": "0-256"
      },
      {
       "model": "TL400",
       "frameType": "T",
       "H": 1600,
       "B": 475,
       "L": "500-4000",
       "DN": "DN80",
       "areaMax": 334,
       "weightRange": "390-2100",
       "volRange": "0-347"
      },
      {
       "model": "TL500",
       "frameType": "T",
       "H": 1620,
       "B": 550,
       "L": "500-4000",
       "DN": "DN100",
       "areaMax": 425,
       "weightRange": "690-4160",
       "volRange": "0-425"
      },
      {
       "model": "TL650",
       "frameType": "K",
       "H": 1750,
       "B": 730,
       "L": "500-4000",
       "DN": "DN200 / DN150",
       "areaMax": 381,
       "weightRange": "700-4700",
       "volRange": "0-496"
      },
      {
       "model": "TL850",
       "frameType": "K",
       "H": 2290,
       "B": 730,
       "L": "500-4000",
       "DN": "DN200 / DN150",
       "areaMax": 536,
       "weightRange": "1000-7000",
       "volRange": "0-645"
      },
      {
       "model": "TL1100",
       "frameType": "K",
       "H": 2290,
       "B": 940,
       "L": "500-4000",
       "DN": "DN250",
       "areaMax": 596,
       "weightRange": "1900-9500",
       "volRange": "0-1116"
      },
      {
       "model": "TL1500",
       "frameType": "K",
       "H": 2834,
       "B": 940,
       "L": "500-4000",
       "DN": "DN250",
       "areaMax": 833,
       "weightRange": "2400-11780",
       "volRange": "0-1495"
      }
     ]
    },
    {
     "id": "welded",
     "name": "thermolineVario — Modul Welded (hàn laser)",
     "kind": "capacity",
     "reqTemplate": "phe",
     "capacityField": "areaMax",
     "capacityUnit": "m²",
     "capacityLabel": "Diện tích trao đổi nhiệt cần (m² max)",
     "note": "Bán hàn (PS module) — chịu áp lực và ăn mòn tốt hơn bản gasketed.",
     "models": [
      {
       "model": "TL90",
       "frameType": "T",
       "H": 845,
       "B": 335,
       "L": "250-2000",
       "DN": "DN40 / DN25",
       "areaMax": 52,
       "weightRange": "120-600",
       "volRange": "0-55"
      },
      {
       "model": "TL150",
       "frameType": "T",
       "H": 1105,
       "B": 335,
       "L": "250-2000",
       "DN": "DN40 / DN25",
       "areaMax": 83,
       "weightRange": "160-830",
       "volRange": "0-83"
      },
      {
       "model": "TL250",
       "frameType": "T",
       "H": 1140,
       "B": 550,
       "L": "500-4000",
       "DN": "DN100",
       "areaMax": 265,
       "weightRange": "510-1820",
       "volRange": "0-287"
      },
      {
       "model": "TL500",
       "frameType": "T",
       "H": 1620,
       "B": 550,
       "L": "500-4000",
       "DN": "DN100",
       "areaMax": 476,
       "weightRange": "690-4160",
       "volRange": "0-477"
      },
      {
       "model": "TL650",
       "frameType": "K",
       "H": 1750,
       "B": 730,
       "L": "500-4000",
       "DN": "DN200 / DN150",
       "areaMax": 450,
       "weightRange": "700-4700",
       "volRange": "0-585"
      },
      {
       "model": "TL850",
       "frameType": "K",
       "H": 2290,
       "B": 730,
       "L": "500-4000",
       "DN": "DN200 / DN150",
       "areaMax": 727,
       "weightRange": "1000-7000",
       "volRange": "0-874"
      },
      {
       "model": "TL1100",
       "frameType": "K",
       "H": 2290,
       "B": 940,
       "L": "500-4000",
       "DN": "DN250",
       "areaMax": 580,
       "weightRange": "1900-9500",
       "volRange": "0-1086"
      }
     ]
    },
    {
     "id": "standard",
     "name": "thermolineVario — Standardized (Frame L)",
     "kind": "capacity",
     "reqTemplate": "phe",
     "capacityField": "areaMax",
     "capacityUnit": "m²",
     "capacityLabel": "Diện tích trao đổi nhiệt cần (m² max)",
     "note": "Bộ máy tiêu chuẩn hóa, áp suất -1/25 bar.",
     "models": [
      {
       "model": "TL0090",
       "frameType": "L",
       "H": 845,
       "B": 315,
       "L": "500-1000",
       "DN": "DN40",
       "areaMax": 21,
       "weightRange": "380",
       "volRange": "44"
      },
      {
       "model": "TL0150",
       "frameType": "L",
       "H": 1105,
       "B": "315-325",
       "L": "500-1000",
       "DN": "DN40",
       "areaMax": 32,
       "weightRange": "545",
       "volRange": "64"
      },
      {
       "model": "TL0250",
       "frameType": "L",
       "H": 1140,
       "B": "520-535",
       "L": "500-2000",
       "DN": "DN100",
       "areaMax": 116,
       "weightRange": "1660",
       "volRange": "250"
      },
      {
       "model": "TL0400",
       "frameType": "L",
       "H": 1600,
       "B": "450-465",
       "L": "500-2000",
       "DN": "DN80",
       "areaMax": 163,
       "weightRange": "1970",
       "volRange": "340"
      },
      {
       "model": "TL0500",
       "frameType": "L",
       "H": 1620,
       "B": "520-550",
       "L": "500-2000",
       "DN": "DN100",
       "areaMax": 207,
       "weightRange": "2540",
       "volRange": "414"
      },
      {
       "model": "TL0650",
       "frameType": "L",
       "H": 1750,
       "B": "695-700",
       "L": "500-1750",
       "DN": "DN150 / DN200",
       "areaMax": 163,
       "weightRange": "2750",
       "volRange": "424"
      },
      {
       "model": "TL0850",
       "frameType": "L",
       "H": 2290,
       "B": "695-700",
       "L": "500-1750",
       "DN": "DN150 / DN200",
       "areaMax": 263,
       "weightRange": "3830",
       "volRange": "604"
      }
     ]
    }
   ]
  }
 ]
};
