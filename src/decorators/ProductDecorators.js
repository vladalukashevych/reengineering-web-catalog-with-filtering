import React from 'react';

/**
 * Decorator: Adds a 'SALE' badge based on price comparison logic.
 */
export const withDiscountBadge = (WrappedComponent) => {
    return (props) => {
        const { newPrice, prevPrice } = props;

        const currentPrice = parseInt(newPrice);
        const originalPrice = parseInt(prevPrice);

        const isOnSale = !isNaN(currentPrice) && !isNaN(originalPrice) && currentPrice < originalPrice;

        return (
            <div style={{ position: 'relative' }}>
                {isOnSale && (
                    <div className="badge sale-badge" style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        backgroundColor: '#ff4d4d',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        zIndex: 1,
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}>
                        SALE
                    </div>
                )}
                <WrappedComponent {...props} />
            </div>
        );
    };
};

/**
 * Decorator: Adds a 'NEW' badge based on a specific property.
 **/
export const withNewArrivalBadge = (WrappedComponent) => {
    return (props) => {
        const isTopRated = props.stars === 5;

        return (
            <div style={{ position: 'relative' }}>
                {isTopRated && (
                    <div className="badge new-badge" style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        zIndex: 1
                    }}>
                        TOP RATED
                    </div>
                )}
                <WrappedComponent {...props} />
            </div>
        );
    };
};