import { create } from "zustand";
import { persist } from "zustand/middleware";
import data from "../data.json"; // Жогоруда түзүлгөн json файлынан маалыматтарды алабыз

export const useStore = create(
    persist(
        (set) => ({
            products: data.products,
            categories: data.categories,
            selectedCategory: "all", // Башында бардык категориялар көрсөтүлөт

            // Категорияны тандап фильтрлөө үчүн экшн
            setSelectedCategory: (categoryId) => set({ selectedCategory: categoryId }),

            // Продукт кошуу (кошумча тапшырмалар үчүн керек болуп калышы мүмкүн)
            addProduct: (product) => set((state) => ({
                products: [...state.products, { ...product, id: Date.now() }]
            })),

            // Продукт өчүрүү
            deleteProduct: (id) => set((state) => ({
                products: state.products.filter((p) => p.id !== id)
            }))
        }),
        { name: "shop-storage" }
    )
);