/* Dữ liệu sơ đồ giải pháp Oracle ERP — nội dung đã rà soát với ARON (12/2026). Toạ độ theo khung 1160 × 648. */
export type L = { vi: string; en: string };
export type Mod = { id: string; code: string; color: string; group: 'scm' | 'mfg' | 'fin' | 'int'; x: number; y: number; w: number; h: number; icon: string; title: L; name: L; sub: L; desc: L; aron: L; links: string[] };
export type Arrow = { id: string; d: string; ends: string[] };
export type Flow = { id: string; name: L; desc: L; mods: string[]; arrows: string[]; steps: { t: L; d: L }[] };
export const MODS: Mod[] = [
 {
  "id": "OM",
  "code": "OM",
  "color": "#3A7CA5",
  "group": "scm",
  "x": 480,
  "y": 0,
  "w": 200,
  "h": 80,
  "icon": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V2.8h6V4M8.5 10h7M8.5 13.5h7M8.5 17h4\"/>",
  "title": {
   "vi": "Order Management",
   "en": "Order Management"
  },
  "name": {
   "vi": "Order Management",
   "en": "Order Management"
  },
  "sub": {
   "vi": "Quản lý đơn bán",
   "en": "Sales orders"
  },
  "desc": {
   "vi": "Báo giá, đơn bán, định giá và chiết khấu (Advanced Pricing), kiểm tra hạn mức tín dụng, giữ hàng, giao hàng và chuyển hoá đơn sang AR qua AutoInvoice.",
   "en": "Quotes, sales orders, pricing and discounts (Advanced Pricing), credit checks, reservations, shipping and invoicing to AR via AutoInvoice."
  },
  "aron": {
   "vi": "Thiết kế loại đơn, luồng phê duyệt, bảng giá theo kênh; tích hợp DMS/TMĐT và hoá đơn điện tử.",
   "en": "Order types, approval flows and channel price lists; DMS/e-commerce and e-invoice integration."
  },
  "links": [
   "INV",
   "AR",
   "CRM",
   "EINV",
   "OIC"
  ]
 },
 {
  "id": "PO",
  "code": "PO",
  "color": "#5B8E64",
  "group": "scm",
  "x": 0,
  "y": 160,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M2.5 4h2.2l2.4 10.3a1 1 0 0 0 1 .7h8.6a1 1 0 0 0 1-.7L20 7.5H5.6\"/><circle cx=\"9\" cy=\"19\" r=\"1.4\"/><circle cx=\"16.5\" cy=\"19\" r=\"1.4\"/>",
  "title": {
   "vi": "Purchasing",
   "en": "Purchasing"
  },
  "name": {
   "vi": "Purchasing",
   "en": "Purchasing"
  },
  "sub": {
   "vi": "Mua hàng",
   "en": "Procurement"
  },
  "desc": {
   "vi": "Đề nghị mua (PR), đơn mua (PO), hợp đồng khung (BPA), iProcurement, phê duyệt nhiều cấp và đối chiếu 2, 3, 4 bên.",
   "en": "Requisitions (PR), purchase orders, blanket agreements (BPA), iProcurement, multi-level approval and 2-, 3- and 4-way matching."
  },
  "aron": {
   "vi": "Chuẩn hoá danh mục nhà cung cấp, hạn mức phê duyệt, mẫu hợp đồng và báo cáo mua hàng.",
   "en": "Standardised supplier master, approval limits, contract templates and purchasing reports."
  },
  "links": [
   "PLAN",
   "QC",
   "INV",
   "AP",
   "HIS"
  ]
 },
 {
  "id": "QC",
  "code": "QC",
  "color": "#A8667A",
  "group": "scm",
  "x": 240,
  "y": 160,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M12 3l7 3v5.2c0 4.4-3 7.9-7 9.8-4-1.9-7-5.4-7-9.8V6z\"/><path d=\"M8.8 12l2.2 2.2 4.3-4.4\"/>",
  "title": {
   "vi": "Quality",
   "en": "Quality"
  },
  "name": {
   "vi": "Quality",
   "en": "Quality"
  },
  "sub": {
   "vi": "Quản lý chất lượng",
   "en": "Quality control"
  },
  "desc": {
   "vi": "Kế hoạch kiểm tra khi nhận hàng, trong sản xuất và trước giao; thu thập kết quả, xử lý hàng không đạt (NCR) và khắc phục (CAPA).",
   "en": "Inspection plans at receipt, in production and before shipment; result collection, nonconformance (NCR) and corrective action (CAPA)."
  },
  "aron": {
   "vi": "Xây dựng kế hoạch kiểm tra theo mặt hàng và nhà cung cấp, gắn với lô/serial để truy xuất.",
   "en": "Inspection plans by item and supplier, linked to lots and serials for traceability."
  },
  "links": [
   "PO",
   "INV",
   "MFG"
  ]
 },
 {
  "id": "INV",
  "code": "INV",
  "color": "#6B6F9B",
  "group": "scm",
  "x": 480,
  "y": 160,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M3 10l9-6 9 6v10.5H3z\"/><path d=\"M7 20.5v-7h10v7M7 17h10\"/>",
  "title": {
   "vi": "Inventory",
   "en": "Inventory"
  },
  "name": {
   "vi": "Inventory",
   "en": "Inventory"
  },
  "sub": {
   "vi": "Quản lý kho",
   "en": "Warehousing"
  },
  "desc": {
   "vi": "Đa kho, đa vị trí, lô và serial, hạn dùng, chuyển kho, kiểm kê chu kỳ, bổ sung min-max.",
   "en": "Multi-warehouse, locators, lots and serials, expiry, transfers, cycle counting and min-max replenishment."
  },
  "aron": {
   "vi": "Thiết kế cấu trúc kho, mã hàng, quy trình nhập xuất và kiểm kê; kết nối máy quét và WMS.",
   "en": "Warehouse structure, item coding, receipt/issue and counting processes; scanner and WMS integration."
  },
  "links": [
   "OM",
   "QC",
   "MFG",
   "AP",
   "COST",
   "MES",
   "HIS"
  ]
 },
 {
  "id": "PLAN",
  "code": "MRP",
  "color": "#94692A",
  "group": "mfg",
  "x": 0,
  "y": 320,
  "w": 200,
  "h": 80,
  "icon": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2\"/><path d=\"M3.5 9.5h17M8 3v4M16 3v4M7.5 17l3-3 2 2 4-4\"/>",
  "title": {
   "vi": "Planning",
   "en": "Planning"
  },
  "name": {
   "vi": "Planning",
   "en": "Planning"
  },
  "sub": {
   "vi": "Hoạch định MRP / ASCP",
   "en": "MRP / ASCP planning"
  },
  "desc": {
   "vi": "Dự báo nhu cầu, lập kế hoạch MPS/MRP (ASCP), đề xuất mua và lệnh sản xuất theo tồn kho và năng lực.",
   "en": "Demand forecasting, MPS/MRP planning (ASCP), purchase and work-order suggestions based on stock and capacity."
  },
  "aron": {
   "vi": "Thiết lập tham số hoạch định, lịch làm việc, chạy thử và đào tạo người lập kế hoạch.",
   "en": "Planning parameters, calendars, pilot runs and planner training."
  },
  "links": [
   "PO",
   "MFG",
   "INV"
  ]
 },
 {
  "id": "MFG",
  "code": "MFG",
  "color": "#1F5A4D",
  "group": "mfg",
  "x": 480,
  "y": 320,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M2.5 20.5h19M4 20.5V11l5 3v-3l5 3V4.5h4.5v16\"/><path d=\"M7.5 17.5h1.5M11.5 17.5H13\"/>",
  "title": {
   "vi": "Manufacturing",
   "en": "Manufacturing"
  },
  "name": {
   "vi": "Manufacturing",
   "en": "Manufacturing"
  },
  "sub": {
   "vi": "Sản xuất BOM / WIP",
   "en": "BOM / WIP production"
  },
  "desc": {
   "vi": "Định mức (BOM), công đoạn (Routing), lệnh sản xuất WIP rời rạc hoặc theo quy trình (OPM), cấp NVL, báo cáo hoàn thành.",
   "en": "Bills of material, routings, discrete or process (OPM) work orders, material issue and completion reporting."
  },
  "aron": {
   "vi": "Số hoá BOM và công đoạn, kết nối MES và cân điện tử, theo dõi tiến độ lệnh sản xuất.",
   "en": "Digitised BOMs and routings, MES and weighing-scale integration, work-order progress tracking."
  },
  "links": [
   "PLAN",
   "INV",
   "QC",
   "COST"
  ]
 },
 {
  "id": "COST",
  "code": "CST",
  "color": "#C8664B",
  "group": "mfg",
  "x": 720,
  "y": 320,
  "w": 200,
  "h": 80,
  "icon": "<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"2.6\"/><path d=\"M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6v-6\"/>",
  "title": {
   "vi": "Cost Management",
   "en": "Cost Management"
  },
  "name": {
   "vi": "Cost Management",
   "en": "Cost Management"
  },
  "sub": {
   "vi": "Giá thành",
   "en": "Product costing"
  },
  "desc": {
   "vi": "Giá vốn chuẩn hoặc bình quân, phân bổ chi phí sản xuất chung, chênh lệch giá mua và sản xuất, tạo bút toán qua SLA.",
   "en": "Standard or average costing, overhead absorption, purchase and production variances, journals via SLA."
  },
  "aron": {
   "vi": "Thiết kế phương pháp tính giá thành theo VAS, quy tắc phân bổ và đối chiếu kho với sổ cái.",
   "en": "Costing method under VAS, allocation rules and inventory-to-ledger reconciliation."
  },
  "links": [
   "INV",
   "MFG",
   "GL"
  ]
 },
 {
  "id": "AR",
  "code": "AR",
  "color": "#7B3A5A",
  "group": "fin",
  "x": 720,
  "y": 0,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M12 10.5v6.5M9.3 14.3L12 17l2.7-2.7\"/>",
  "title": {
   "vi": "Receivables",
   "en": "Receivables"
  },
  "name": {
   "vi": "Receivables",
   "en": "Receivables"
  },
  "sub": {
   "vi": "Công nợ phải thu",
   "en": "Customer receivables"
  },
  "desc": {
   "vi": "Hoá đơn bán, công nợ phải thu, thu tiền, cấn trừ, nhắc nợ và tuổi nợ.",
   "en": "Customer invoices, receivables, receipts, netting, dunning and ageing."
  },
  "aron": {
   "vi": "Kết nối hoá đơn điện tử, mẫu thu tiền theo ngân hàng, báo cáo tuổi nợ.",
   "en": "E-invoice integration, bank-specific receipt formats and ageing reports."
  },
  "links": [
   "OM",
   "CM",
   "GL",
   "EINV",
   "HIS"
  ]
 },
 {
  "id": "AP",
  "code": "AP",
  "color": "#7B3A5A",
  "group": "fin",
  "x": 720,
  "y": 160,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z\"/><path d=\"M14 3v5h5M12 17.5V11M9.3 13.7L12 11l2.7 2.7\"/>",
  "title": {
   "vi": "Payables",
   "en": "Payables"
  },
  "name": {
   "vi": "Payables",
   "en": "Payables"
  },
  "sub": {
   "vi": "Công nợ phải trả",
   "en": "Supplier payables"
  },
  "desc": {
   "vi": "Hoá đơn mua, đối chiếu với PO và phiếu nhập, lịch thanh toán, tạm ứng, ghi tăng tài sản sang FA.",
   "en": "Supplier invoices matched to POs and receipts, payment schedules, prepayments and asset additions to FA."
  },
  "aron": {
   "vi": "Tự động đối chiếu 3 bên, lệnh chi điện tử qua kết nối ngân hàng.",
   "en": "Automatic 3-way matching and electronic payments through bank integration."
  },
  "links": [
   "INV",
   "PO",
   "GL",
   "CM",
   "FA",
   "BANK"
  ]
 },
 {
  "id": "CM",
  "code": "CM",
  "color": "#7B3A5A",
  "group": "fin",
  "x": 960,
  "y": 0,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M19 7.5V6a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20H19a2 2 0 0 0 2-2v-8.5a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 1 3 6.5\"/><circle cx=\"16.5\" cy=\"13.8\" r=\"1.2\"/>",
  "title": {
   "vi": "Cash Management",
   "en": "Cash Management"
  },
  "name": {
   "vi": "Cash Management",
   "en": "Cash Management"
  },
  "sub": {
   "vi": "Quản lý tiền",
   "en": "Cash & bank"
  },
  "desc": {
   "vi": "Sao kê ngân hàng, đối chiếu tự động với AR và AP, dự báo dòng tiền.",
   "en": "Bank statements, automatic reconciliation with AR and AP, cash forecasting."
  },
  "aron": {
   "vi": "Kết nối Host-to-Host với ngân hàng, quy tắc đối chiếu tự động.",
   "en": "Host-to-Host bank connectivity and automatic reconciliation rules."
  },
  "links": [
   "AR",
   "AP",
   "GL",
   "BANK"
  ]
 },
 {
  "id": "GL",
  "code": "GL",
  "color": "#7B3A5A",
  "group": "fin",
  "x": 960,
  "y": 160,
  "w": 200,
  "h": 80,
  "icon": "<path d=\"M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v15H7a2.5 2.5 0 0 0-2.5 2.5z\"/><path d=\"M4.5 20.5A2.5 2.5 0 0 0 7 23h12.5v-5M8.5 7.5h7M8.5 11h5\"/>",
  "title": {
   "vi": "General Ledger",
   "en": "General Ledger"
  },
  "name": {
   "vi": "General Ledger",
   "en": "General Ledger"
  },
  "sub": {
   "vi": "Sổ cái",
   "en": "Ledger & reporting"
  },
  "desc": {
   "vi": "Sổ cái, nhiều sổ song song (VAS, IFRS), khoá kỳ, hợp nhất và báo cáo tài chính.",
   "en": "General ledger, parallel ledgers (VAS, IFRS), period close, consolidation and financial statements."
  },
  "aron": {
   "vi": "Thiết kế hệ thống tài khoản, báo cáo theo mẫu Bộ Tài chính và báo cáo quản trị.",
   "en": "Chart of accounts, Ministry of Finance statutory reports and management reporting."
  },
  "links": [
   "AP",
   "CM",
   "FA",
   "COST",
   "AR",
   "APEX",
   "HIS"
  ]
 },
 {
  "id": "FA",
  "code": "FA",
  "color": "#7B3A5A",
  "group": "fin",
  "x": 960,
  "y": 320,
  "w": 200,
  "h": 80,
  "icon": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1.5\"/><path d=\"M9 7h1.5M13.5 7H15M9 11h1.5M13.5 11H15M10 21v-4.5h4V21\"/>",
  "title": {
   "vi": "Fixed Assets",
   "en": "Fixed Assets"
  },
  "name": {
   "vi": "Fixed Assets",
   "en": "Fixed Assets"
  },
  "sub": {
   "vi": "Tài sản cố định",
   "en": "Asset accounting"
  },
  "desc": {
   "vi": "Ghi tăng từ AP, khấu hao theo nhiều sổ, điều chuyển, đánh giá lại và thanh lý.",
   "en": "Additions from AP, depreciation across books, transfers, revaluation and retirement."
  },
  "aron": {
   "vi": "Chuyển đổi danh mục tài sản, thiết lập phương pháp khấu hao theo quy định.",
   "en": "Asset register conversion and depreciation methods per regulation."
  },
  "links": [
   "AP",
   "GL"
  ]
 },
 {
  "id": "OIC",
  "code": "OIC",
  "color": "#94692A",
  "group": "int",
  "x": 24,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<circle cx=\"6\" cy=\"12\" r=\"2.6\"/><circle cx=\"18\" cy=\"5.5\" r=\"2.6\"/><circle cx=\"18\" cy=\"18.5\" r=\"2.6\"/><path d=\"M8.3 10.8l7.4-4M8.3 13.2l7.4 4\"/>",
  "title": {
   "vi": "Integration",
   "en": "Integration"
  },
  "name": {
   "vi": "Oracle Integration",
   "en": "Oracle Integration"
  },
  "sub": {
   "vi": "OIC · API · SOA",
   "en": "OIC · API · SOA"
  },
  "desc": {
   "vi": "Nền tảng tích hợp OIC, REST API và SOA, làm cầu nối giữa Oracle và các hệ thống khác.",
   "en": "Oracle Integration Cloud, REST APIs and SOA connecting Oracle with other systems."
  },
  "aron": {
   "vi": "Thiết kế kiến trúc tích hợp, giám sát và xử lý lỗi giao dịch.",
   "en": "Integration architecture, monitoring and transaction error handling."
  },
  "links": [
   "OM",
   "CRM",
   "EINV",
   "BANK",
   "MES",
   "APEX",
   "HIS"
  ]
 },
 {
  "id": "EINV",
  "code": "HĐĐT",
  "color": "#94692A",
  "group": "int",
  "x": 184,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<path d=\"M6 2.5h12v19l-2.5-1.6-2.5 1.6-2.5-1.6-2.5 1.6L6 19.9z\"/><path d=\"M9 7.5h6M9 11h6M9.5 15.3l1.5 1.5 3.2-3.2\"/>",
  "title": {
   "vi": "Hoá đơn ĐT",
   "en": "E-invoice"
  },
  "name": {
   "vi": "Hoá đơn điện tử",
   "en": "E-invoice"
  },
  "sub": {
   "vi": "VNPT · Viettel · MISA",
   "en": "VNPT · Viettel · MISA"
  },
  "desc": {
   "vi": "Phát hành hoá đơn điện tử từ AR và OM qua nhà cung cấp VNPT, Viettel, MISA.",
   "en": "Issue e-invoices from AR and OM through VNPT, Viettel and MISA."
  },
  "aron": {
   "vi": "Kết nối hai chiều, đồng bộ số hoá đơn và trạng thái với cơ quan thuế.",
   "en": "Two-way integration that syncs invoice numbers and status with the tax authority."
  },
  "links": [
   "AR",
   "OM",
   "OIC"
  ]
 },
 {
  "id": "BANK",
  "code": "H2H",
  "color": "#94692A",
  "group": "int",
  "x": 344,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<path d=\"M3 9l9-5.5L21 9M4 9h16M6.5 9v8M10.2 9v8M13.8 9v8M17.5 9v8M3.5 20.5h17\"/>",
  "title": {
   "vi": "Ngân hàng",
   "en": "Banking"
  },
  "name": {
   "vi": "Ngân hàng",
   "en": "Banking"
  },
  "sub": {
   "vi": "Thanh toán · sao kê",
   "en": "Payments · statements"
  },
  "desc": {
   "vi": "Lệnh chi từ AP, sao kê tự động vào CM qua kết nối Host-to-Host.",
   "en": "Payments from AP and automatic statements into CM through Host-to-Host links."
  },
  "aron": {
   "vi": "Kết nối với các ngân hàng lớn tại Việt Nam, mã hoá và phê duyệt lệnh chi.",
   "en": "Connections to major Vietnamese banks with encryption and payment approval."
  },
  "links": [
   "CM",
   "AP",
   "OIC"
  ]
 },
 {
  "id": "MES",
  "code": "WMS",
  "color": "#94692A",
  "group": "int",
  "x": 504,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<path d=\"M3 7V4.5A1.5 1.5 0 0 1 4.5 3H7M17 3h2.5A1.5 1.5 0 0 1 21 4.5V7M21 17v2.5a1.5 1.5 0 0 1-1.5 1.5H17M7 21H4.5A1.5 1.5 0 0 1 3 19.5V17M7 7.5v9M10 7.5v9M12.5 7.5v9M15 7.5v9M17.5 7.5v9\"/>",
  "title": {
   "vi": "WMS",
   "en": "WMS"
  },
  "name": {
   "vi": "WMS",
   "en": "WMS"
  },
  "sub": {
   "vi": "Kho · mã vạch",
   "en": "Warehouse · barcode"
  },
  "desc": {
   "vi": "Hệ thống quản lý kho (WMS), máy quét mã vạch: nhận hàng, cất hàng, soạn hàng và giao hàng đồng bộ với Inventory.",
   "en": "Warehouse management (WMS) and barcode scanners: receiving, put-away, picking and shipping in sync with Inventory."
  },
  "aron": {
   "vi": "Đồng bộ phiếu nhập, xuất, chuyển kho và tồn kho theo thời gian thực.",
   "en": "Real-time sync of receipts, issues, transfers and on-hand stock."
  },
  "links": [
   "INV",
   "OM",
   "OIC"
  ]
 },
 {
  "id": "CRM",
  "code": "CRM",
  "color": "#94692A",
  "group": "int",
  "x": 664,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<circle cx=\"9\" cy=\"8\" r=\"3.3\"/><path d=\"M2.8 20.5c0-3.7 2.8-6.2 6.2-6.2s6.2 2.5 6.2 6.2\"/><circle cx=\"17\" cy=\"9\" r=\"2.6\"/><path d=\"M16.3 14.3c2.9.2 5 2.4 5 6\"/>",
  "title": {
   "vi": "CRM",
   "en": "CRM"
  },
  "name": {
   "vi": "CRM",
   "en": "CRM"
  },
  "sub": {
   "vi": "Khách hàng · đơn",
   "en": "Customers · orders"
  },
  "desc": {
   "vi": "CRM quản lý khách hàng, cơ hội và báo giá, đẩy đơn hàng đã chốt vào OM.",
   "en": "CRM for customers, opportunities and quotes, pushing won orders into OM."
  },
  "aron": {
   "vi": "Đồng bộ khách hàng, đơn hàng, tồn kho khả dụng và giá.",
   "en": "Sync of customers, orders, available stock and prices."
  },
  "links": [
   "OM",
   "OIC"
  ]
 },
 {
  "id": "APEX",
  "code": "APEX",
  "color": "#94692A",
  "group": "int",
  "x": 824,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<path d=\"M3.5 17.5a8.5 8.5 0 1 1 17 0\"/><path d=\"M12 17.5l4.2-5.2\"/><circle cx=\"12\" cy=\"17.5\" r=\"1.3\"/><path d=\"M3.5 20.8h17\"/>",
  "title": {
   "vi": "APEX",
   "en": "APEX"
  },
  "name": {
   "vi": "APEX",
   "en": "APEX"
  },
  "sub": {
   "vi": "Dashboard · app",
   "en": "Dashboards · apps"
  },
  "desc": {
   "vi": "Oracle APEX, OTBI và OAC cho dashboard, phê duyệt trên di động và ứng dụng mở rộng trên dữ liệu ERP.",
   "en": "Oracle APEX, OTBI and OAC for dashboards, mobile approvals and extension apps on ERP data."
  },
  "aron": {
   "vi": "Xây ứng dụng APEX và dashboard quản trị, có thể kèm tra cứu bằng ngôn ngữ tự nhiên.",
   "en": "APEX apps and management dashboards, optionally with natural-language lookup."
  },
  "links": [
   "GL",
   "OIC",
   "INV",
   "OM"
  ]
 },
 {
  "id": "HIS",
  "code": "HIS",
  "color": "#94692A",
  "group": "int",
  "x": 984,
  "y": 536,
  "w": 148,
  "h": 88,
  "icon": "<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3.5\"/><path d=\"M12 8v8M8 12h8\"/>",
  "title": {
   "vi": "HIS",
   "en": "HIS"
  },
  "name": {
   "vi": "HIS",
   "en": "HIS"
  },
  "sub": {
   "vi": "Bệnh viện",
   "en": "Hospitals"
  },
  "desc": {
   "vi": "Hệ thống thông tin bệnh viện (HIS) kết nối với Oracle: viện phí, dược và vật tư y tế đồng bộ sang AR, INV và GL; nhu cầu mua đẩy sang PO, iProcurement và thầu bảo hiểm y tế.",
   "en": "Hospital information system (HIS) connected to Oracle: hospital fees, pharmacy and medical supplies sync to AR, INV and GL; purchase needs flow to PO, iProcurement and health-insurance tenders."
  },
  "aron": {
   "vi": "Đồng bộ danh mục thuốc, vật tư, doanh thu viện phí và công nợ bảo hiểm sang Oracle; kết nối đề nghị mua, iProcurement và kết quả thầu BHYT vào PO.",
   "en": "Sync of drug and supply catalogues, fee revenue and insurance receivables to Oracle; requisitions, iProcurement and insurance tender results into PO."
  },
  "links": [
   "AR",
   "INV",
   "GL",
   "PO",
   "OIC"
  ]
 }
];
export const ARROWS: Arrow[] = [{"id": "A1", "d": "M 580 80 L 580 155", "ends": ["OM", "INV"]}, {"id": "A2", "d": "M 680 40 L 715 40", "ends": ["OM", "AR"]}, {"id": "A3", "d": "M 200 200 L 235 200", "ends": ["PO", "QC"]}, {"id": "A4", "d": "M 440 200 L 475 200", "ends": ["QC", "INV"]}, {"id": "A5", "d": "M 680 200 L 715 200", "ends": ["INV", "AP"]}, {"id": "A6", "d": "M 920 184 L 955 184", "ends": ["AP", "GL"]}, {"id": "A7", "d": "M 920 40 L 955 40", "ends": ["AR", "CM"]}, {"id": "A8", "d": "M 1060 80 L 1060 155", "ends": ["CM", "GL"]}, {"id": "A9", "d": "M 1060 320 L 1060 245", "ends": ["FA", "GL"]}, {"id": "A10", "d": "M 100 320 L 100 245", "ends": ["PLAN", "PO"]}, {"id": "A11", "d": "M 200 360 L 475 360", "ends": ["PLAN", "MFG"]}, {"id": "A12", "d": "M 546 240 L 546 315", "ends": ["INV", "MFG"]}, {"id": "A13", "d": "M 613 320 L 613 245", "ends": ["MFG", "INV"]}, {"id": "A14", "d": "M 680 360 L 715 360", "ends": ["MFG", "COST"]}, {"id": "A15", "d": "M 920 360 L 940 360 L 940 216 L 955 216", "ends": ["COST", "GL"]}];
export const FLOWS: Flow[] = [
 {
  "id": "O2C",
  "name": {
   "vi": "Order to Cash",
   "en": "Order to Cash"
  },
  "desc": {
   "vi": "Từ đơn bán đến tiền về tài khoản và lên sổ cái.",
   "en": "From sales order to cash in the bank and on the ledger."
  },
  "mods": [
   "OM",
   "INV",
   "AR",
   "CM",
   "GL",
   "CRM",
   "EINV",
   "BANK",
   "MES"
  ],
  "arrows": [
   "A1",
   "A2",
   "A7",
   "A8"
  ],
  "steps": [
   {
    "t": {
     "vi": "Nhận đơn và định giá",
     "en": "Order entry and pricing"
    },
    "d": {
     "vi": "OM nhận đơn từ sales, DMS hoặc TMĐT, áp bảng giá và kiểm tra tín dụng.",
     "en": "OM takes orders from sales, DMS or e-commerce, applies price lists and checks credit."
    }
   },
   {
    "t": {
     "vi": "Giữ hàng và giao hàng",
     "en": "Reserve and ship"
    },
    "d": {
     "vi": "INV giữ hàng, xuất kho theo lô, cập nhật tồn.",
     "en": "INV reserves stock, ships by lot and updates on-hand."
    }
   },
   {
    "t": {
     "vi": "Xuất hoá đơn",
     "en": "Invoice"
    },
    "d": {
     "vi": "AutoInvoice tạo hoá đơn AR, phát hành hoá đơn điện tử.",
     "en": "AutoInvoice creates AR invoices and issues e-invoices."
    }
   },
   {
    "t": {
     "vi": "Thu tiền",
     "en": "Collect"
    },
    "d": {
     "vi": "CM đối chiếu sao kê ngân hàng với công nợ AR.",
     "en": "CM reconciles bank statements against AR."
    }
   },
   {
    "t": {
     "vi": "Hạch toán",
     "en": "Account"
    },
    "d": {
     "vi": "Doanh thu, giá vốn và công nợ lên GL qua SLA.",
     "en": "Revenue, COGS and receivables post to GL via SLA."
    }
   }
  ]
 },
 {
  "id": "P2P",
  "name": {
   "vi": "Procure to Pay",
   "en": "Procure to Pay"
  },
  "desc": {
   "vi": "Từ nhu cầu mua đến thanh toán nhà cung cấp.",
   "en": "From purchase need to supplier payment."
  },
  "mods": [
   "PLAN",
   "PO",
   "QC",
   "INV",
   "AP",
   "CM",
   "GL",
   "BANK"
  ],
  "arrows": [
   "A10",
   "A3",
   "A4",
   "A5",
   "A6"
  ],
  "steps": [
   {
    "t": {
     "vi": "Đề xuất mua",
     "en": "Requisition"
    },
    "d": {
     "vi": "MRP hoặc bộ phận tạo PR, phê duyệt theo hạn mức.",
     "en": "MRP or departments raise PRs, approved by limits."
    }
   },
   {
    "t": {
     "vi": "Đặt hàng",
     "en": "Order"
    },
    "d": {
     "vi": "PO hoặc hợp đồng khung gửi nhà cung cấp.",
     "en": "POs or blanket agreements go to suppliers."
    }
   },
   {
    "t": {
     "vi": "Nhận và kiểm tra",
     "en": "Receive and inspect"
    },
    "d": {
     "vi": "QC kiểm tra khi nhận, hàng đạt nhập kho INV.",
     "en": "QC inspects at receipt; accepted goods go into INV."
    }
   },
   {
    "t": {
     "vi": "Đối chiếu hoá đơn",
     "en": "Match invoice"
    },
    "d": {
     "vi": "AP đối chiếu 3 bên PO, phiếu nhập, hoá đơn.",
     "en": "AP 3-way matches PO, receipt and invoice."
    }
   },
   {
    "t": {
     "vi": "Thanh toán và hạch toán",
     "en": "Pay and account"
    },
    "d": {
     "vi": "Lệnh chi qua ngân hàng, bút toán lên GL.",
     "en": "Payments through the bank, journals to GL."
    }
   }
  ]
 },
 {
  "id": "P2PR",
  "name": {
   "vi": "Plan to Produce",
   "en": "Plan to Produce"
  },
  "desc": {
   "vi": "Từ kế hoạch đến thành phẩm và giá thành.",
   "en": "From plan to finished goods and product cost."
  },
  "mods": [
   "PLAN",
   "MFG",
   "INV",
   "QC",
   "COST",
   "GL"
  ],
  "arrows": [
   "A11",
   "A12",
   "A13",
   "A14",
   "A15"
  ],
  "steps": [
   {
    "t": {
     "vi": "Hoạch định",
     "en": "Plan"
    },
    "d": {
     "vi": "MRP/ASCP tính nhu cầu, đề xuất lệnh sản xuất.",
     "en": "MRP/ASCP calculates demand and suggests work orders."
    }
   },
   {
    "t": {
     "vi": "Phát lệnh và cấp NVL",
     "en": "Release and issue"
    },
    "d": {
     "vi": "WIP phát lệnh theo BOM, INV cấp nguyên vật liệu.",
     "en": "WIP releases orders by BOM; INV issues materials."
    }
   },
   {
    "t": {
     "vi": "Sản xuất và kiểm tra",
     "en": "Produce and inspect"
    },
    "d": {
     "vi": "WIP ghi nhận sản lượng, QC kiểm tra công đoạn.",
     "en": "WIP records output; QC inspects operations."
    }
   },
   {
    "t": {
     "vi": "Nhập thành phẩm",
     "en": "Complete"
    },
    "d": {
     "vi": "Hoàn thành lệnh, nhập kho thành phẩm.",
     "en": "Orders complete into finished-goods stock."
    }
   },
   {
    "t": {
     "vi": "Tính giá thành",
     "en": "Cost"
    },
    "d": {
     "vi": "Cost Management phân bổ chi phí, bút toán lên GL.",
     "en": "Cost Management absorbs costs and posts to GL."
    }
   }
  ]
 },
 {
  "id": "R2R",
  "name": {
   "vi": "Record to Report",
   "en": "Record to Report"
  },
  "desc": {
   "vi": "Gom số liệu từ các phân hệ về sổ cái và báo cáo.",
   "en": "Bring subledger data to the ledger and into reports."
  },
  "mods": [
   "AR",
   "AP",
   "CM",
   "FA",
   "COST",
   "GL",
   "APEX"
  ],
  "arrows": [
   "A6",
   "A8",
   "A9",
   "A15"
  ],
  "steps": [
   {
    "t": {
     "vi": "Ghi nhận phân hệ con",
     "en": "Subledger accounting"
    },
    "d": {
     "vi": "AR, AP, FA, Cost tạo bút toán qua SLA.",
     "en": "AR, AP, FA and Cost create journals via SLA."
    }
   },
   {
    "t": {
     "vi": "Đối chiếu",
     "en": "Reconcile"
    },
    "d": {
     "vi": "Đối chiếu công nợ, kho, tiền với sổ cái.",
     "en": "Reconcile receivables, inventory and cash to the ledger."
    }
   },
   {
    "t": {
     "vi": "Khoá kỳ",
     "en": "Close"
    },
    "d": {
     "vi": "Khoá kỳ theo trình tự phân hệ, chạy khấu hao.",
     "en": "Close periods module by module and run depreciation."
    }
   },
   {
    "t": {
     "vi": "Báo cáo",
     "en": "Report"
    },
    "d": {
     "vi": "Báo cáo tài chính VAS/IFRS, hợp nhất.",
     "en": "VAS/IFRS financial statements and consolidation."
    }
   },
   {
    "t": {
     "vi": "Phân tích",
     "en": "Analyse"
    },
    "d": {
     "vi": "Dashboard APEX/OAC cho ban điều hành.",
     "en": "APEX/OAC dashboards for management."
    }
   }
  ]
 },
 {
  "id": "INT",
  "name": {
   "vi": "Tích hợp & mở rộng",
   "en": "Integration & extensions"
  },
  "desc": {
   "vi": "Các kết nối giúp Oracle chạy trọn vẹn tại Việt Nam.",
   "en": "The connections that make Oracle work end to end in Vietnam."
  },
  "mods": [
   "OIC",
   "EINV",
   "BANK",
   "MES",
   "CRM",
   "APEX",
   "HIS",
   "OM",
   "AR",
   "AP",
   "CM",
   "INV",
   "GL",
   "PO"
  ],
  "arrows": [],
  "steps": [
   {
    "t": {
     "vi": "Hoá đơn điện tử",
     "en": "E-invoice"
    },
    "d": {
     "vi": "Phát hành từ AR/OM qua nhà cung cấp HĐĐT.",
     "en": "Issued from AR/OM through the e-invoice provider."
    }
   },
   {
    "t": {
     "vi": "Ngân hàng",
     "en": "Banking"
    },
    "d": {
     "vi": "Lệnh chi và sao kê tự động Host-to-Host.",
     "en": "Host-to-Host payments and automatic statements."
    }
   },
   {
    "t": {
     "vi": "Kho",
     "en": "Warehouse"
    },
    "d": {
     "vi": "WMS và máy quét đồng bộ với Inventory.",
     "en": "WMS and scanners in sync with Inventory."
    }
   },
   {
    "t": {
     "vi": "Bán hàng",
     "en": "Sales"
    },
    "d": {
     "vi": "CRM đẩy đơn hàng đã chốt vào OM.",
     "en": "CRM pushes won orders into OM."
    }
   },
   {
    "t": {
     "vi": "Y tế",
     "en": "Healthcare"
    },
    "d": {
     "vi": "HIS đồng bộ viện phí, dược, vật tư sang AR, INV, GL; kết nối PO, iProcurement và thầu bảo hiểm y tế.",
     "en": "HIS syncs fees, pharmacy and supplies to AR, INV and GL; connects PO, iProcurement and health-insurance tenders."
    }
   },
   {
    "t": {
     "vi": "Mở rộng",
     "en": "Extend"
    },
    "d": {
     "vi": "APEX: dashboard và ứng dụng trên dữ liệu ERP.",
     "en": "APEX dashboards and apps on ERP data."
    }
   }
  ]
 }
];
