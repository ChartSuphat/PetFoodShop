import React, { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Truck, Shield, Heart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import type { CartItem } from '../../types';

const CartPage: React.FC = () => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    getTotalPrice, 
    getTotalItems, 
    clearCart 
  } = useCart();
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'credit-card'
  });

  const formatPrice = (price: number): string => {
    return `฿${price.toLocaleString()}`;
  };

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    setShowCheckoutForm(true);
  };

  const handlePlaceOrder = async () => {
    setIsCheckingOut(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Here you would normally send the order to your backend
    console.log('Order placed:', {
      cart: cart,
      customerInfo,
      total: getTotalPrice(),
      orderDate: new Date().toISOString()
    });
    
    // Clear cart and show success
    clearCart();
    setIsCheckingOut(false);
    setShowCheckoutForm(false);
    alert('Order placed successfully! Thank you for your purchase.');
  };

  const isEmoji = (image: string): boolean => {
    return image.length <= 4 && !image.includes('/');
  };

  // Empty cart state
  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8">Add some products to get started!</p>
            <button 
              onClick={() => window.history.back()}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.history.back()}
              className="p-2 hover:bg-white rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {getTotalItems()} items
            </span>
          </div>
          
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-medium transition-colors"
            >
              Clear Cart
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">Cart Items</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {cart.map((item: CartItem) => (
                  <div key={item.id} className="p-6 flex gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {isEmoji(item.image) ? (
                        <div className="text-3xl">{item.image}</div>
                      ) : (
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="text-2xl">📦</div>';
                          }}
                        />
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-800 text-lg">{item.name}</h3>
                          <p className="text-gray-600 text-sm">{item.brand} • {item.size}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium text-lg min-w-[2rem] text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="font-bold text-lg text-red-600">
                            {formatPrice(item.currentPrice * item.quantity)}
                          </div>
                          {item.oldPrice && (
                            <div className="text-sm text-gray-400 line-through">
                              {formatPrice(item.oldPrice * item.quantity)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({getTotalItems()} items)</span>
                  <span className="font-medium">{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">{formatPrice(getTotalPrice() * 0.07)}</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-red-600">{formatPrice(getTotalPrice() * 1.07)}</span>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Truck className="w-4 h-4 text-green-500" />
                    Free shipping on orders over ฿1,000
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Shield className="w-4 h-4 text-blue-500" />
                    30-day return guarantee
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Heart className="w-4 h-4 text-red-500" />
                    Quality pet nutrition guaranteed
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>

        {/* Checkout Modal */}
        {showCheckoutForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-800">Checkout</h2>
              </div>
              
              <div className="p-6">
                <form className="space-y-6">
                  {/* Customer Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={customerInfo.email}
                        onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        value={customerInfo.city}
                        onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
                        className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                    <textarea
                      placeholder="Full Address"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      className="w-full mt-4 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      rows={3}
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="payment"
                          value="credit-card"
                          checked={customerInfo.paymentMethod === 'credit-card'}
                          onChange={(e) => setCustomerInfo({...customerInfo, paymentMethod: e.target.value})}
                          className="text-red-500"
                        />
                        <CreditCard className="w-5 h-5" />
                        <span>Credit Card</span>
                      </label>
                      
                      <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="payment"
                          value="qr-code"
                          checked={customerInfo.paymentMethod === 'qr-code'}
                          onChange={(e) => setCustomerInfo({...customerInfo, paymentMethod: e.target.value})}
                          className="text-red-500"
                        />
                        <div className="w-5 h-5 border-2 border-gray-400 rounded flex items-center justify-center">
                          <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
                        </div>
                        <span>QR Code Payment</span>
                      </label>
                      
                      <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="payment"
                          value="cash-on-delivery"
                          checked={customerInfo.paymentMethod === 'cash-on-delivery'}
                          onChange={(e) => setCustomerInfo({...customerInfo, paymentMethod: e.target.value})}
                          className="text-red-500"
                        />
                        <Truck className="w-5 h-5" />
                        <span>Cash on Delivery</span>
                      </label>
                    </div>

                    {/* QR Code Display */}
                    {customerInfo.paymentMethod === 'qr-code' && (
                      <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                        <div className="text-center">
                          <h4 className="font-semibold text-gray-800 mb-2">Scan QR Code to Pay</h4>
                          <p className="text-sm text-gray-600 mb-4">Total: {formatPrice(getTotalPrice() * 1.07)}</p>
                          
                          {/* Mock QR Code */}
                          <div className="inline-block bg-white p-4 rounded-lg shadow-md">
                            <div className="w-48 h-48 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-lg relative overflow-hidden">
                              {/* QR Code Pattern Mockup */}
                              <div className="absolute inset-2 grid grid-cols-12 gap-px">
                                {Array.from({ length: 144 }, (_, i) => (
                                  <div
                                    key={i}
                                    className={`${
                                      Math.random() > 0.5 ? 'bg-white' : 'bg-transparent'
                                    } aspect-square`}
                                  />
                                ))}
                              </div>
                              
                              {/* Corner squares */}
                              <div className="absolute top-2 left-2 w-8 h-8 border-2 border-white">
                                <div className="w-4 h-4 bg-white m-1"></div>
                              </div>
                              <div className="absolute top-2 right-2 w-8 h-8 border-2 border-white">
                                <div className="w-4 h-4 bg-white m-1"></div>
                              </div>
                              <div className="absolute bottom-2 left-2 w-8 h-8 border-2 border-white">
                                <div className="w-4 h-4 bg-white m-1"></div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4 space-y-2">
                            <p className="text-sm font-medium text-gray-700">Supported Payment Apps:</p>
                            <div className="flex justify-center gap-4 text-xs text-gray-600">
                              <span className="bg-white px-3 py-1 rounded-full border">TrueMoney</span>
                              <span className="bg-white px-3 py-1 rounded-full border">PromptPay</span>
                              <span className="bg-white px-3 py-1 rounded-full border">SCB Easy</span>
                              <span className="bg-white px-3 py-1 rounded-full border">K-Plus</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-3">
                              Scan with your mobile banking app or e-wallet
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Order Summary */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold mb-3">Order Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>{formatPrice(getTotalPrice())}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax:</span>
                        <span>{formatPrice(getTotalPrice() * 0.07)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>Total:</span>
                        <span className="text-red-600">{formatPrice(getTotalPrice() * 1.07)}</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* Modal Actions */}
              <div className="p-6 border-t border-gray-200 flex gap-4">
                <button
                  onClick={() => setShowCheckoutForm(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isCheckingOut}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;