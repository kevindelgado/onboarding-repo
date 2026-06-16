import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { StarRating } from '../components/StarRating';

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === productId);
  const [averageRating, setAverageRating] = useState(product?.rating ?? 0);
  const [ratingCount, setRatingCount] = useState(product?.ratingCount ?? 0);
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setQuantity(1);
    setAverageRating(product?.rating ?? 0);
    setRatingCount(product?.ratingCount ?? 0);
    setUserRating(0);
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [productId, product]);

  if (isLoading) {
    return (
      <div style={{ backgroundColor: '#FAF9F7', minHeight: '100vh', padding: '40px 32px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
            <div style={{ backgroundColor: '#F5F3F0', height: '500px', borderRadius: '16px' }} />
            <div>
              <div style={{ backgroundColor: '#F5F3F0', height: '48px', borderRadius: '8px', marginBottom: '20px', width: '70%' }} />
              <div style={{ backgroundColor: '#F5F3F0', height: '32px', borderRadius: '8px', marginBottom: '32px', width: '30%' }} />
              <div style={{ backgroundColor: '#F5F3F0', height: '120px', borderRadius: '8px', marginBottom: '32px' }} />
              <div style={{ backgroundColor: '#F5F3F0', height: '56px', borderRadius: '8px', width: '50%' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ backgroundColor: '#FAF9F7', minHeight: '100vh', padding: '40px 32px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center', paddingTop: '100px' }}>
          <h1
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              color: '#1A1A1A',
              marginBottom: '16px',
              fontSize: '32px',
            }}
          >
            Product Not Found
          </h1>
          <p style={{ color: '#9A9A9A', marginBottom: '32px', fontSize: '16px' }}>
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            style={{
              backgroundColor: '#E07A5F',
              color: 'white',
              padding: '14px 32px',
              borderRadius: '6px',
              display: 'inline-block',
              fontWeight: '600',
              fontSize: '15px',
            }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleRateProduct = (rating: number) => {
    if (userRating) {
      const updatedAverage = (averageRating * ratingCount - userRating + rating) / ratingCount;
      setAverageRating(updatedAverage);
    } else {
      const updatedAverage = (averageRating * ratingCount + rating) / (ratingCount + 1);
      setAverageRating(updatedAverage);
      setRatingCount((count) => count + 1);
    }

    setUserRating(rating);
  };

  return (
    <div style={{ backgroundColor: '#FAF9F7', minHeight: '100vh', padding: '40px 32px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          style={{
            color: '#6B6B6B',
            marginBottom: '32px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '500',
          }}
        >
          <span style={{ fontSize: '18px' }}>←</span> Back to {product.category}
        </Link>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '64px',
            marginTop: '24px',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '40px',
            boxShadow: '0 4px 12px rgba(26, 26, 26, 0.06)',
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              borderRadius: '12px',
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <p
              style={{
                color: '#E07A5F',
                fontSize: '13px',
                fontWeight: '600',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              {product.category}
            </p>
            <h1
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                color: '#1A1A1A',
                marginBottom: '12px',
                fontSize: '36px',
                fontWeight: '600',
                letterSpacing: '-0.5px',
              }}
            >
              {product.name}
            </h1>
            <div style={{ marginBottom: '20px' }}>
              <StarRating rating={averageRating} ratingCount={ratingCount} />
            </div>
            <span
              style={{
                color: '#E07A5F',
                fontSize: '32px',
                fontWeight: '700',
                display: 'block',
                marginBottom: '32px',
              }}
            >
              ${product.price.toFixed(2)}
            </span>
            <p
              style={{
                color: '#6B6B6B',
                lineHeight: '1.8',
                marginBottom: '40px',
                fontSize: '16px',
              }}
            >
              {product.description}
            </p>
            <div
              style={{
                marginBottom: '32px',
                padding: '24px',
                backgroundColor: '#FAF9F7',
                borderRadius: '12px',
                border: '1px solid #F0EEEB',
              }}
            >
              <h2
                style={{
                  color: '#1A1A1A',
                  fontSize: '18px',
                  fontWeight: '600',
                  marginBottom: '12px',
                }}
              >
                Rate this product
              </h2>
              <StarRating
                rating={userRating || averageRating}
                onRate={handleRateProduct}
                size={28}
                showValue={false}
                label="Rate this product"
              />
              {userRating > 0 && (
                <p style={{ color: '#6B6B6B', fontSize: '14px', marginTop: '12px' }}>
                  Thanks for rating this product {userRating} out of 5 stars.
                </p>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '32px',
                paddingTop: '24px',
                borderTop: '1px solid #F0EEEB',
              }}
            >
              <label style={{ color: '#1A1A1A', fontWeight: '500', fontSize: '15px' }}>Quantity:</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{
                    backgroundColor: '#F5F3F0',
                    color: '#1A1A1A',
                    border: 'none',
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    fontSize: '18px',
                    fontWeight: '500',
                  }}
                >
                  -
                </button>
                <span
                  style={{
                    color: '#1A1A1A',
                    minWidth: '48px',
                    textAlign: 'center',
                    fontSize: '16px',
                    fontWeight: '600',
                  }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  style={{
                    backgroundColor: '#F5F3F0',
                    color: '#1A1A1A',
                    border: 'none',
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    fontSize: '18px',
                    fontWeight: '500',
                  }}
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#E07A5F',
                color: '#fff',
                border: 'none',
                padding: '18px 32px',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '600',
                width: '100%',
                letterSpacing: '0.5px',
                marginTop: 'auto',
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
