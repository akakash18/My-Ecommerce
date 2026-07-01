import { CheckCircle2, MapPin, Pencil, Phone, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";

function AddressCard({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId,
}) {
  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`cursor-pointer transition-shadow hover:shadow-md ${
        selectedId?._id === addressInfo?._id
          ? "border-primary ring-2 ring-primary"
          : "border-border"
      }`}
    >
      <CardContent className="grid p-4 gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <MapPin className="h-4 w-4" />
            <span>{addressInfo?.city}</span>
          </div>
          {selectedId?._id === addressInfo?._id ? (
            <CheckCircle2 className="h-5 w-5 text-primary" />
          ) : null}
        </div>
        <Label className="leading-relaxed text-muted-foreground">
          {addressInfo?.address}
        </Label>
        <div className="grid gap-1 text-sm text-muted-foreground">
          <span>Pincode: {addressInfo?.pincode}</span>
          <span className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5" />
            {addressInfo?.phone}
          </span>
          {addressInfo?.notes ? <span>{addressInfo.notes}</span> : null}
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0 flex gap-2">
        <Button
          variant="outline"
          className="flex-1 gap-2"
          onClick={() => handleEditAddress(addressInfo)}
        >
          <Pencil className="h-4 w-4" />
          Edit
        </Button>
        <Button
          variant="destructive"
          className="flex-1 gap-2"
          onClick={() => handleDeleteAddress(addressInfo)}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}

export default AddressCard;
