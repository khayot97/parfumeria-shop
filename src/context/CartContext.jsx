import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 1. Savatcha holati (LocalStorage bilan)
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('myCart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 2. Qidiruv holati (Global Search)
    const [searchTerm, setSearchTerm] = useState("");

    // 3. Alert (Xabarnoma) holati
    const [openAlert, setOpenAlert] = useState(false);

    // 4. To'lov turi (Payment Method) - YaNGI QO'SHILDI
    const [paymentMethod, setPaymentMethod] = useState('cash');

    // Savatcha o'zgarganda LocalStorage-ga saqlash
    useEffect(() => {
        localStorage.setItem('myCart', JSON.stringify(cart));
    }, [cart]);

    // --- FUNKSIYALAR ---

    // Savatga qo'shish
    const addToCart = (product) => {
        setCart((prevCart) => {
            const isExist = prevCart.find(item => item.id === product.id);
            if (isExist) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setOpenAlert(true);
    };

    // Sonini kamaytirish
    const decreaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id 
                    ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } 
                    : item
            )
        );
    };

    // Sonini oshirish
    const increaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    // Savatdan o'chirish
    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    // Savatni butunlay tozalash (Buyurtmadan keyin)
    const clearCart = () => {
        setCart([]);
    };

    // --- HISOBLASH QISMI ---
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleCloseAlert = () => setOpenAlert(false);

    return (
        <CartContext.Provider value={{ 
            cart, 
            searchTerm,     
            setSearchTerm,  
            addToCart, 
            decreaseQuantity, 
            increaseQuantity, 
            removeFromCart, 
            clearCart,      
            totalPrice, 
            totalItems, 
            openAlert, 
            handleCloseAlert,
            // To'lov turi uchun yangi qiymatlar
            paymentMethod,
            setPaymentMethod
        }}>
            {children}
        </CartContext.Provider>
    );
};