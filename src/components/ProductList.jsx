import React from "react";
import { useStore } from "../store/useStore";
import ProductCard from "./ProductCard";
import { Button, Box, Typography } from "@mui/material";

export default function ProductList() {
    const { products, categories, selectedCategory, setSelectedCategory } = useStore();

    // Категория боюнча фильтрлөө логикасы
    const filteredProducts = selectedCategory === "all"
        ? products
        : products.filter((p) => p.categoryId === selectedCategory);

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Продукттар каталогу
            </Typography>

            {/* Категория баскычтары (Фильтрация) */}
            <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
                <Button 
                    variant={selectedCategory === "all" ? "contained" : "outlined"}
                    onClick={() => setSelectedCategory("all")}
                >
                    Баары
                </Button>
                {categories.map((cat) => (
                    <Button 
                        key={cat.id}
                        variant={selectedCategory === cat.id ? "contained" : "outlined"}
                        onClick={() => setSelectedCategory(cat.id)}
                    >
                        {cat.title}
                    </Button>
                ))}
            </Box>

            {/* Продукттардын карточкаларын тизмелөө */}
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <Typography variant="body1">Бул категорияда продукттар жок.</Typography>
                )}
            </Box>
        </Box>
    );
}