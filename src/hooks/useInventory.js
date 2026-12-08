import useLocalStorage from './useLocalStorage'
import { initialCategories, initialSuppliers, initialMaterials, initialTransactions } from '../data/initialData'

export default function useInventory() {
  const [categories, setCategories] = useLocalStorage('tailorstock.categories', initialCategories)
  const [suppliers, setSuppliers] = useLocalStorage('tailorstock.suppliers', initialSuppliers)
  const [materials, setMaterials] = useLocalStorage('tailorstock.materials', initialMaterials)
  const [transactions, setTransactions] = useLocalStorage('tailorstock.transactions', initialTransactions)

  return { categories, setCategories, suppliers, setSuppliers, materials, setMaterials, transactions, setTransactions }
}
