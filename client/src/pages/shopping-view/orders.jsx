import ShoppingOrders from "@/components/shopping-view/orders";
import accImg from "../../assets/account.jpg";

function ShoppingOrdersPage() {
  return (
    <div className="flex flex-col">
      <div className="relative h-[300px] w-full overflow-hidden">
        <img src={accImg} className="h-full w-full object-cover object-center" />
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-8 py-8">
        <ShoppingOrders />
      </div>
    </div>
  );
}

export default ShoppingOrdersPage;
