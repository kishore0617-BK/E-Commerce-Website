import React from 'react';

const ProductSkeleton = () => {
    return (
        <div className="card">
            <div className="aspect-square skeleton rounded-none" />
            <div className="p-4 space-y-3">
                <div className="h-4 skeleton w-3/4" />
                <div className="flex justify-between items-center">
                    <div className="h-4 skeleton w-1/4" />
                    <div className="h-6 skeleton w-1/4" />
                </div>
                <div className="h-10 skeleton w-full mt-4" />
            </div>
        </div>
    );
};

export default ProductSkeleton;
