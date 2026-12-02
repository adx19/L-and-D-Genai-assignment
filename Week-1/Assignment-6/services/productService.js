import { products } from "../data/products.js";

function normalize(value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function searchProduct(productName) {
    const normalizedName = normalize(productName);

    let product = products.find(
        item => normalize(item.name) === normalizedName
    );

    if (!product) {
        const nameWithoutRam = normalizedName
            .replace(/\b\d+\s*gb(?:\s+ram)?\b/gi, "")
            .replace(/\s+/g, " ")
            .trim();

        const requestedRam = normalizedName.match(
            /\b(\d+)\s*gb(?:\s+ram)?\b/i
        );

        product = products.find(item => {
            if (normalize(item.name) !== nameWithoutRam) {
                return false;
            }

            if (requestedRam) {
                const actualRam = item.ram?.match(
                    /^(\d+)\s*GB$/i
                );

                return actualRam &&
                    Number(actualRam[1]) === Number(requestedRam[1]);
            }

            return true;
        });
    }

    if (!product) {
        return {
            found: false,
            productName,
            message: "Product not found in the store"
        };
    }

    return {
        found: true,
        product: {
            ...product,
            available: product.stock > 0
        },
        currency: "INR"
    };
}

export function filterProducts(
    category,
    maxPrice,
    minRamGB
) {
    const normalizedCategory = normalize(category);

    const matchingProducts = products.filter(product => {
        if (
            normalize(product.category) !== normalizedCategory
        ) {
            return false;
        }

        if (
            maxPrice !== undefined &&
            product.price > maxPrice
        ) {
            return false;
        }

        if (minRamGB !== undefined) {
            const ramMatch = product.ram?.match(
                /^(\d+)\s*GB$/i
            );

            if (!ramMatch) {
                return false;
            }

            const ramGB = Number(ramMatch[1]);

            if (ramGB < minRamGB) {
                return false;
            }
        }

        return true;
    });

    return {
        category: normalizedCategory,
        maxPrice: maxPrice ?? null,
        minRamGB: minRamGB ?? null,
        count: matchingProducts.length,
        products: matchingProducts.map(product => ({
            ...product,
            available: product.stock > 0
        })),
        currency: "INR"
    };
}

export function checkStock(productName) {
    const result = searchProduct(productName);

    if (!result.found) {
        return result;
    }

    const product = result.product;

    return {
        found: true,
        productName: product.name,
        stock: product.stock,
        available: product.stock > 0,
        message: product.stock > 0
            ? "Product is in stock"
            : "Product is out of stock"
    };
}