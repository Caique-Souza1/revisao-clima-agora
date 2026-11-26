import { Alert } from "react-native";
import type { City } from "../../api";

export function useFavoritesViewModel(onRemove: (city: City) => void) {
  function confirmRemove(city: City) {
    Alert.alert(
      "Remover favorita",
      `Deseja remover ${city.name} das favoritas?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Remover", style: "destructive", onPress: () => onRemove(city) },
      ],
    );
  }

  return { confirmRemove };
}
