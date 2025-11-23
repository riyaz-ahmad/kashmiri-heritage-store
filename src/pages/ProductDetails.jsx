import React from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import { products } from '../data/products';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === id);

    if (!product) {
        return <div className="container mx-auto px-4 py-12 text-center">Product not found</div>;
    }

    const handleAddToCart = () => {
        addToCart(product);
        alert('Added to cart!');
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="h-96 bg-gray-100 rounded-xl overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h1 className="text-4xl font-serif font-bold mb-4 text-secondary">{product.name}</h1>
                    <p className="text-2xl text-primary font-bold mb-6">₹{product.price} / {product.unit}</p>
                    <p className="text-gray-700 mb-8 leading-relaxed">
                        {product.description}
                    </p>
                    <Button onClick={handleAddToCart}>Add to Cart</Button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
