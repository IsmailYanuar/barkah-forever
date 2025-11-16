import React, { createContext, useContext, useState, useMemo } from 'react';
const DISCOUNT_RULES = {
    "MAHASISWAUI": { type: "percentage", value: 0.10 },
    "BISAHEMAT25": { type: "fixed", value: 25000 }
};

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]); 
    const [checkoutItems, setCheckoutItems] = useState([]);
    const [isCheckoutMode, setIsCheckoutMode] = useState(false);
    const [discountCode, setDiscountCode] = useState(null); 
    const enableCheckoutMode = () => setIsCheckoutMode(true);
    const disableCheckoutMode = () => setIsCheckoutMode(false);
    const addItem = (setItems, item) => {
        setItems((prevItems) => {
            const existingItem = prevItems.find((i) => i.id === item.id);
            if (existingItem) {
                return prevItems.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            } else {
                return [...prevItems, { ...item, quantity: 1, note: "" }];
            }
        });
    };

    const decreaseItem = (setItems, item) => {
        setItems((prevItems) => {
            const existingItem = prevItems.find((i) => i.id === item.id);
            if (existingItem.quantity === 1) {
                return prevItems.filter((i) => i.id !== item.id);
            } else {
                return prevItems.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
                );
            }
        });
    };
    
    const updateNote = (setItems, itemId, note) => {
        setItems((prevItems) =>
            prevItems.map((i) => (i.id === itemId ? { ...i, note: note } : i))
        );
    };

    const getTotalQuantity = (items) => {
        return items.reduce((total, item) => total + item.quantity, 0);
    };
    
    const getTotalPrice = (items) => {
        return items.reduce((total, item) => total + item.harga * item.quantity, 0);
    };

    const addToCart = (item) => {
        disableCheckoutMode(); 
        addItem(setCartItems, item);
    };

    const decreaseQuantity = (item) => {
        decreaseItem(setCartItems, item);
    };

    const updateItemNote = (itemId, note) => {
        updateNote(setCartItems, itemId, note);
    };
    
    const getCartTotalQuantity = () => getTotalQuantity(cartItems);
    const getCartTotalPrice = () => getTotalPrice(cartItems);

    const moveCartToCheckout = () => {
        setCheckoutItems(cartItems); 
        setCartItems([]); 
        enableCheckoutMode(); 
    };

    const addToCheckout = (item) => {
        enableCheckoutMode(); 
        addItem(setCheckoutItems, item);
    };

    const decreaseCheckoutQuantity = (item) => {
        decreaseItem(setCheckoutItems, item);
    };

    const updateCheckoutItemNote = (itemId, note) => {
        updateNote(setCheckoutItems, itemId, note);
    };

    const getCheckoutTotalQuantity = () => getTotalQuantity(checkoutItems);
    const getCheckoutTotalPrice = () => getTotalPrice(checkoutItems);
    const applyDiscountCode = (code) => {
        const foundRule = Object.keys(DISCOUNT_RULES).find(key => key === code);
        if (foundRule) {
            setDiscountCode(code);
        } else {
            setDiscountCode(null);
        }
    };

    const getDiscountAmount = useMemo(() => {
        if (!discountCode) return 0;
        
        const total = getCheckoutTotalPrice();
        const rule = DISCOUNT_RULES[discountCode];

        if (!rule) return 0;

        if (rule.type === "percentage") {
            return Math.round(total * rule.value);
        }
        if (rule.type === "fixed") {
            return rule.value;
        }
        return 0;
    }, [discountCode, checkoutItems]); 

    const getCheckoutFinalPrice = () => {
        return Math.max(0, getCheckoutTotalPrice() - getDiscountAmount);
    };

    const value = {
        isCheckoutMode,
        enableCheckoutMode,
        disableCheckoutMode,
        cartItems,
        addToCart,
        decreaseQuantity,
        updateItemNote,
        getCartTotalQuantity,
        getCartTotalPrice,
        moveCartToCheckout,
        checkoutItems,
        addToCheckout,
        decreaseCheckoutQuantity,
        updateCheckoutItemNote,
        getCheckoutTotalQuantity,
        getCheckoutTotalPrice,
        discountCode,
        discountAmount: getDiscountAmount,
        getCheckoutFinalPrice,
        applyDiscountCode,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};