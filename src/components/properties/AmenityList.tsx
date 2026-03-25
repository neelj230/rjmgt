import {
  WashingMachine,
  Car,
  Users,
  UserCheck,
  Waves,
  Train,
  Dog,
  PawPrint,
  Thermometer,
  Trash2,
  Droplets,
  Building2,
  TreePine,
  ShoppingBag,
  UtensilsCrossed,
  School,
  GraduationCap,
  Wifi,
  Home,
  Plug,
  Fence,
  Ban,
  MapPin,
  Maximize,
  Route,
  Refrigerator,
} from "lucide-react";
import type { Amenity } from "@/types/property";

const iconMap: Record<string, React.ElementType> = {
  "wash": WashingMachine,
  "washing-machine": WashingMachine,
  "car": Car,
  "users": Users,
  "user-check": UserCheck,
  "waves": Waves,
  "train": Train,
  "dog": Dog,
  "paw-print": PawPrint,
  "thermometer": Thermometer,
  "trash-2": Trash2,
  "droplets": Droplets,
  "building": Building2,
  "tree-pine": TreePine,
  "shopping-bag": ShoppingBag,
  "utensils-crossed": UtensilsCrossed,
  "utensils": UtensilsCrossed,
  "school": School,
  "graduation-cap": GraduationCap,
  "wifi": Wifi,
  "home": Home,
  "plug": Plug,
  "fence": Fence,
  "ban": Ban,
  "map-pin": MapPin,
  "maximize": Maximize,
  "route": Route,
  "refrigerator": Refrigerator,
};

export function AmenityList({ amenities }: { amenities: Amenity[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {amenities.map((amenity) => {
        const Icon = iconMap[amenity.icon] || Building2;
        return (
          <div
            key={amenity.name}
            className="flex items-center gap-3 text-neutral-700"
          >
            <Icon className="w-5 h-5 text-forest-500 flex-shrink-0" />
            <span>{amenity.name}</span>
          </div>
        );
      })}
    </div>
  );
}
