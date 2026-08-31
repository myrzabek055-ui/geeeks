import React from "react";
import { Card, CardMedia, CardContent, Typography, Button, Chip } from "@mui/material";
import { useStore } from "../store/useStore";

export default function ProductCard({ product }) {
    const deleteProduct = useStore((state) => state.deleteProduct);

    return (
        <Card sx={{ 
            maxWidth: 345, 
            m: 2, 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "space-between",
            transition: "0.3s", 
            "&:hover": {
                transform: "translateY(-5px)", 
                boxShadow: 6 
            }
        }}>
            <CardMedia
                component="img"
                height="160"
                image={product.image}
                alt={product.title}
            />
            <CardContent>
                <Typography variant="h6" component="div">
                    {product.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                    {product.description}
                </Typography>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h6" color="primary">
                        ${product.price}
                    </Typography>
                    <Chip 
                        label={product.inStock ? "Бар" : "Жок"} 
                        color={product.inStock ? "success" : "error"} 
                        size="small" 
                    />
                </div>
            </CardContent>
            <div style={{ padding: "16px", paddingTop: 0 }}>
                <Button 
                    variant="outlined" 
                    color="error" 
                    fullWidth 
                    onClick={() => deleteProduct(product.id)}
                >
                    Өчүрүү
                </Button>
            </div>
        </Card>
    );
}