export const initialCategories = [
  { id: 'CAT-001', name: 'Fabrics', description: 'Woven and textile materials' },
  { id: 'CAT-002', name: 'Threads', description: 'Sewing and embroidery threads' },
  { id: 'CAT-003', name: 'Fasteners', description: 'Zippers, buttons and closures' },
  { id: 'CAT-004', name: 'Sewing Tools', description: 'Tools used in tailoring production' },
  { id: 'CAT-005', name: 'Accessories', description: 'Haberdashery and workshop accessories' },
  { id: 'CAT-006', name: 'Other Materials', description: 'Materials outside standard categories' },
]

export const initialSuppliers = [
  { id: 'SUP-001', name: 'Aso Oke Supplies', phone: '+234 803 555 1010', email: 'orders@asokesupplies.ng', address: '18 Balogun Market, Lagos', description: 'Traditional fabrics and Ankara supplier.' },
  { id: 'SUP-002', name: 'Premier Sewing Co.', phone: '+234 802 445 7821', email: 'sales@premiersewing.com', address: '42 Textile Avenue, Ikeja', description: 'Threads, zippers, needles and workshop tools.' },
  { id: 'SUP-003', name: 'Textile House Nigeria', phone: '+234 806 220 4418', email: 'info@textilehouse.ng', address: '7 Allen Avenue, Lagos', description: 'Cotton, silk and lace fabric distributor.' },
]

export const initialMaterials = [
  { id: 'MAT-001', name: 'Ankara Fabric', category: 'Fabrics', description: 'Premium cotton Ankara print fabric', quantity: 240, unit: 'yards', unitPrice: 3500, supplier: 'Aso Oke Supplies', minimumStock: 50, dateAdded: '2026-11-10' },
  { id: 'MAT-002', name: 'Cotton Fabric', category: 'Fabrics', description: 'Plain white cotton for linings and shirts', quantity: 180, unit: 'yards', unitPrice: 2200, supplier: 'Textile House Nigeria', minimumStock: 40, dateAdded: '2026-11-12' },
  { id: 'MAT-003', name: 'Silk Fabric', category: 'Fabrics', description: 'Emerald silk fabric for occasion wear', quantity: 18, unit: 'yards', unitPrice: 8500, supplier: 'Textile House Nigeria', minimumStock: 25, dateAdded: '2026-11-15' },
  { id: 'MAT-004', name: 'Lace Fabric', category: 'Fabrics', description: 'Decorative floral lace fabric', quantity: 64, unit: 'yards', unitPrice: 4800, supplier: 'Aso Oke Supplies', minimumStock: 20, dateAdded: '2026-11-18' },
  { id: 'MAT-005', name: 'Sewing Thread – Black', category: 'Threads', description: 'Polyester all-purpose sewing thread', quantity: 96, unit: 'reels', unitPrice: 650, supplier: 'Premier Sewing Co.', minimumStock: 30, dateAdded: '2026-11-20' },
  { id: 'MAT-006', name: 'Sewing Thread – White', category: 'Threads', description: 'Polyester all-purpose sewing thread', quantity: 12, unit: 'reels', unitPrice: 650, supplier: 'Premier Sewing Co.', minimumStock: 30, dateAdded: '2026-11-20' },
  { id: 'MAT-007', name: 'Brass Zippers', category: 'Fasteners', description: 'Assorted 12-inch brass zippers', quantity: 300, unit: 'pieces', unitPrice: 280, supplier: 'Premier Sewing Co.', minimumStock: 60, dateAdded: '2026-11-22' },
  { id: 'MAT-008', name: 'Pearl Buttons', category: 'Fasteners', description: 'Mixed pearl shirt buttons', quantity: 520, unit: 'pieces', unitPrice: 45, supplier: 'Premier Sewing Co.', minimumStock: 100, dateAdded: '2026-11-24' },
  { id: 'MAT-009', name: 'Tailoring Needles', category: 'Sewing Tools', description: 'Universal hand sewing needle pack', quantity: 0, unit: 'packs', unitPrice: 1400, supplier: 'Premier Sewing Co.', minimumStock: 15, dateAdded: '2026-11-26' },
  { id: 'MAT-010', name: 'Measuring Tape', category: 'Sewing Tools', description: 'Flexible 150 cm measuring tape', quantity: 42, unit: 'pieces', unitPrice: 900, supplier: 'Premier Sewing Co.', minimumStock: 12, dateAdded: '2026-11-28' },
  { id: 'MAT-011', name: 'Dressmaker Scissors', category: 'Sewing Tools', description: 'Professional fabric cutting scissors', quantity: 8, unit: 'pieces', unitPrice: 5600, supplier: 'Premier Sewing Co.', minimumStock: 10, dateAdded: '2026-12-01' },
  { id: 'MAT-012', name: 'Tailoring Chalk', category: 'Accessories', description: 'Pack of assorted fabric chalk', quantity: 36, unit: 'boxes', unitPrice: 1200, supplier: 'Aso Oke Supplies', minimumStock: 15, dateAdded: '2026-12-02' },
]

export const initialTransactions = [
  { id: 'TRX-001', type: 'in', materialId: 'MAT-001', materialName: 'Ankara Fabric', quantity: 120, date: '2026-12-08', supplier: 'Aso Oke Supplies', reason: '', note: 'December fabric replenishment' },
  { id: 'TRX-002', type: 'out', materialId: 'MAT-005', materialName: 'Sewing Thread – Black', quantity: 18, date: '2026-12-08', supplier: '', reason: 'Tailoring production', note: 'Issued for bulk garment order' },
  { id: 'TRX-003', type: 'in', materialId: 'MAT-007', materialName: 'Brass Zippers', quantity: 300, date: '2026-12-07', supplier: 'Premier Sewing Co.', reason: '', note: 'New stock received' },
  { id: 'TRX-004', type: 'out', materialId: 'MAT-003', materialName: 'Silk Fabric', quantity: 24, date: '2026-12-06', supplier: '', reason: 'Customer order', note: 'Evening gown materials' },
  { id: 'TRX-005', type: 'in', materialId: 'MAT-009', materialName: 'Tailoring Needles', quantity: 50, date: '2026-12-05', supplier: 'Premier Sewing Co.', reason: '', note: 'Restocked needle packs' },
]
