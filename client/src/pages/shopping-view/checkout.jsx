import Address from "@/components/shopping-view/address";
import img from "../../assets/account.jpg";
import { useDispatch, useSelector } from "react-redux";
import UserCartItemsContent from "@/components/shopping-view/cart-items-content";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createNewOrder } from "@/store/shop/order-slice";
import { useToast } from "@/components/ui/use-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatINR } from "@/lib/currency";
import { useNavigate } from "react-router-dom";

const upiOptions = [
  { id: "gpay", label: "Google Pay" },
  { id: "phonepe", label: "PhonePe" },
  { id: "paytm", label: "Paytm" },
  { id: "bhim", label: "BHIM UPI" },
  { id: "upi-id", label: "Enter UPI ID" },
];

function ShoppingCheckout() {
  const { cartItems } = useSelector((state) => state.shopCart);
  const { user } = useSelector((state) => state.auth);
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [isPaymentStart, setIsPaymentStart] = useState(false);
  const [selectedUpiOption, setSelectedUpiOption] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const dispatch = useDispatch();
  const { toast } = useToast();
  const navigate = useNavigate();

  console.log(currentSelectedAddress, "cartItems");

  const totalCartAmount =
    cartItems && cartItems.items && cartItems.items.length > 0
      ? cartItems.items.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  function handleInitiateUpiPayment() {
    if (!cartItems?.items?.length) {
      toast({
        title: "Your cart is empty. Please add items to proceed",
        variant: "destructive",
      });

      return;
    }
    if (currentSelectedAddress === null) {
      toast({
        title: "Please select one address to proceed.",
        variant: "destructive",
      });

      return;
    }
    if (selectedUpiOption === "upi-id" && upiId.trim() === "") {
      toast({
        title: "Please enter your UPI ID.",
        variant: "destructive",
      });

      return;
    }

    const orderData = {
      userId: user?.id,
      cartId: cartItems?._id,
      cartItems: cartItems.items.map((singleCartItem) => ({
        productId: singleCartItem?.productId,
        title: singleCartItem?.title,
        image: singleCartItem?.image,
        price:
          singleCartItem?.salePrice > 0
            ? singleCartItem?.salePrice
            : singleCartItem?.price,
        quantity: singleCartItem?.quantity,
      })),
      addressInfo: {
        addressId: currentSelectedAddress?._id,
        address: currentSelectedAddress?.address,
        city: currentSelectedAddress?.city,
        pincode: currentSelectedAddress?.pincode,
        phone: currentSelectedAddress?.phone,
        notes: currentSelectedAddress?.notes,
      },
      orderStatus: "confirmed",
      paymentMethod:
        selectedUpiOption === "upi-id" ? `upi:${upiId.trim()}` : selectedUpiOption,
      paymentStatus: "paid",
      totalAmount: totalCartAmount,
      orderDate: new Date(),
      orderUpdateDate: new Date(),
      paymentId: `UPI-${Date.now()}`,
      payerId: "",
    };

    setIsPaymentStart(true);
    dispatch(createNewOrder(orderData)).then((data) => {
      console.log(data, "sangam");
      if (data?.payload?.success) {
        toast({
          title: data?.payload?.message || "Order placed successfully",
        });
        navigate("/shop/payment-success");
      } else {
        setIsPaymentStart(false);
        toast({
          title: data?.payload?.message || "Unable to place order",
          variant: "destructive",
        });
      }
    });
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative h-[180px] sm:h-[240px] md:h-[300px] w-full overflow-hidden">
        <img src={img} className="h-full w-full object-cover object-center" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] gap-5 mt-5 p-4 md:p-6">
        <Address
          selectedId={currentSelectedAddress}
          setCurrentSelectedAddress={setCurrentSelectedAddress}
        />
        <div className="flex flex-col gap-4 rounded-lg border bg-background p-4 shadow-sm">
          <div>
            <h2 className="text-lg font-bold">Order Summary</h2>
            <p className="text-sm text-muted-foreground">
              Review your cart and choose a UPI payment option.
            </p>
          </div>
          {cartItems && cartItems.items && cartItems.items.length > 0
            ? cartItems.items.map((item) => (
                <UserCartItemsContent cartItem={item} />
              ))
            : null}
          <div className="mt-2 space-y-4 border-t pt-4">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold">{formatINR(totalCartAmount)}</span>
            </div>
          </div>
          <div className="grid gap-3 border-t pt-4">
            <Label className="font-bold">Pay with UPI</Label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {upiOptions.map((option) => (
                <Button
                  key={option.id}
                  type="button"
                  variant={selectedUpiOption === option.id ? "default" : "outline"}
                  onClick={() => setSelectedUpiOption(option.id)}
                  className="h-auto min-h-11 whitespace-normal px-3 py-2 text-sm"
                >
                  {option.label}
                </Button>
              ))}
            </div>
            {selectedUpiOption === "upi-id" ? (
              <Input
                value={upiId}
                onChange={(event) => setUpiId(event.target.value)}
                placeholder="name@bank"
              />
            ) : null}
          </div>
          <div className="mt-4 w-full">
            <Button
              onClick={handleInitiateUpiPayment}
              disabled={isPaymentStart}
              className="w-full"
            >
              {isPaymentStart
                ? "Confirming UPI payment..."
                : "Place order with UPI"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCheckout;
